"use client";

import { fillTime } from "@/lib/shared/fill-time";
import { track } from "@/lib/track";
import { privateWhatsApp } from "@/lib/whatsapp";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import {
  AREAS,
  EXPERIENCE,
  GRAD_YEARS,
  TOOLS,
  areaLabel,
  prettySize,
  resumeProblem,
  validate,
  type AreaId,
  type ApplicationPayload,
  type FieldErrors,
} from "@/lib/careers/schema";
import { CONTACT } from "@/lib/site";
import Select from "@/components/shared/Select";
import ResumeDrop, { type Phase } from "./ResumeDrop";

type Values = {
  area: AreaId;
  position: string;
  name: string;
  phone: string;
  email: string;
  experience: string;
  link: string;
  note: string;
  consent: boolean;
  subject: string;
  languages: string;
  tools: string[];
  college: string;
  gradYear: string;
  role: string;
  trap: string;
};

const EMPTY: Values = {
  area: "teaching",
  position: "",
  name: "",
  phone: "",
  email: "",
  experience: "",
  link: "",
  note: "",
  consent: false,
  subject: "",
  languages: "",
  tools: [],
  college: "",
  gradYear: "",
  role: "",
  trap: "",
};

type Status = "idle" | "sending" | "done" | "failed" | "slow";
type Errs = FieldErrors & { resume?: string };

/* One request with real upload progress (fetch cannot report it). Resolves with the HTTP status and the JSON body. */
function post(fd: FormData, onProgress: (p: number) => void): Promise<{ status: number; data: Record<string, unknown> }> {
  return new Promise((resolve, reject) => {
    const x = new XMLHttpRequest();
    x.open("POST", "/api/careers");
    x.responseType = "text";
    x.timeout = 90_000;
    x.upload.onprogress = e => e.lengthComputable && onProgress(e.loaded / e.total);
    x.upload.onload = () => onProgress(1);
    x.onerror = () => reject(new Error("network"));
    x.ontimeout = () => reject(new Error("timeout"));
    x.onload = () => {
      let data: Record<string, unknown> = {};
      try {
        data = JSON.parse(x.responseText);
      } catch {
        /* a non-JSON body (a proxy error page, say) is treated as a failure below */
      }
      resolve({ status: x.status, data });
    };
    x.send(fd);
  });
}

function Field({
  id,
  label,
  optional,
  error,
  hint,
  className,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`fld${error ? " bad" : ""}${className ? ` ${className}` : ""}`} data-field={id}>
      <label htmlFor={`ap-${id}`} id={`ap-${id}-l`}>
        {label}
        {optional && <em>Optional</em>}
      </label>
      {children}
      {hint && !error && <p className="hint">{hint}</p>}
      {error && (
        <p className="err" id={`ap-${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

const reduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function CareersForm() {
  const [v, setV] = useState<Values>(EMPTY);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [progress, setProgress] = useState(0);
  const [touched, setTouched] = useState<Partial<Record<string, boolean>>>({});
  const [serverErrors, setServerErrors] = useState<Errs>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failCode, setFailCode] = useState("");
  const thanks = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const opened = useRef(0);
  useEffect(() => {
    opened.current = performance.now();
  }, []);

  /* An opening or area card elsewhere on the page picks the role here; /careers?area=tech does too. */
  useEffect(() => {
    const pick = (area: string, position = "") => {
      if (!AREAS.some(a => a.id === area)) return;
      setV(p => ({ ...p, area: area as AreaId, position, tools: [] }));
    };
    const q = new URLSearchParams(location.search).get("area");
    if (q) pick(q);
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ area: string; position?: string }>).detail;
      if (d) pick(d.area, d.position || "");
    };
    addEventListener("careers:area", on);
    return () => removeEventListener("careers:area", on);
  }, []);

  const errors = useMemo<Errs>(() => {
    const e: Errs = { ...validate(v as Partial<ApplicationPayload>), ...serverErrors };
    if (fileError) e.resume = fileError;
    else if (!file) e.resume = serverErrors.resume || "Please attach your resume.";
    return e;
  }, [v, serverErrors, file, fileError]);

  const shown = (k: string) => (touched[k] || (k === "resume" && fileError) ? errors[k as keyof Errs] : undefined);
  const touch = (k: string) => setTouched(t => (t[k] ? t : { ...t, [k]: true }));

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV(p => ({ ...p, [k]: val }));
    setServerErrors(e => (e[k as keyof Errs] ? { ...e, [k]: undefined } : e));
    if (status === "failed" || status === "slow") setStatus("idle");
  };
  const text = (k: keyof Values) => ({
    id: `ap-${k}`,
    value: v[k] as string,
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set(k, e.target.value as never),
    onBlur: () => touch(k),
    "aria-invalid": shown(k) ? true : undefined,
    "aria-describedby": shown(k) ? `ap-${k}-err` : undefined,
  });

  const pick = (k: keyof Values) => ({
    id: `ap-${k}`,
    value: v[k] as string,
    onChange: (val: string) => set(k, val as never),
    onBlur: () => touch(k),
    invalid: !!shown(k),
    describedBy: shown(k) ? `ap-${k}-err` : undefined,
  });

  const pickFile = (f: File) => {
    const problem = resumeProblem(f);
    if (problem) {
      setFile(null);
      setFileError(problem);
    } else {
      setFile(f);
      setFileError("");
    }
    setServerErrors(e => (e.resume ? { ...e, resume: undefined } : e));
    touch("resume");
    if (status === "failed" || status === "slow") setStatus("idle");
  };
  const clearFile = () => {
    setFile(null);
    setFileError("");
    setTouched(t => ({ ...t, resume: false })); // taking a file away is not an error until they try to send
  };

  const phase: Phase = status === "sending" ? "sending" : status === "done" ? "done" : "idle";
  const toolSet = TOOLS[v.area];
  const area = AREAS.find(a => a.id === v.area)!;

  const mailto = () => {
    const body = [
      `Hi, I'd like to apply: ${v.position || areaLabel(v.area)}.`,
      v.name ? `Name: ${v.name}` : null,
      v.phone ? `Phone: ${v.phone}` : null,
      v.experience ? `Experience: ${v.experience}` : null,
      v.link ? `Link: ${v.link}` : null,
      v.note.trim() || null,
      "",
      "(I'm attaching my resume to this email.)",
    ]
      .filter(x => x !== null)
      .join("\n");
    return `mailto:${CONTACT.careersEmail}?subject=${encodeURIComponent(`Application: ${v.position || areaLabel(v.area)}${v.name ? `, ${v.name}` : ""}`)}&body=${encodeURIComponent(body)}`;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setTouched(Object.fromEntries([...Object.keys(v), "resume"].map(k => [k, true])));
    const bad = Object.keys(errors).find(k => errors[k as keyof Errs]);
    if (bad) {
      const order = Array.from(formRef.current?.querySelectorAll<HTMLElement>("[data-field]") || []);
      const el = order.find(n => errors[n.dataset.field as keyof Errs]);
      const target = el?.querySelector<HTMLElement>("input:not([type=hidden]),select,textarea,button");
      target?.focus({ preventScroll: true });
      (el || target)?.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" });
      return;
    }
    if (!file) return;

    const fd = new FormData();
    const q = new URLSearchParams(location.search);
    const campaign = ["utm_source", "utm_medium", "utm_campaign"].map(k => q.get(k)).filter(Boolean).join(" / ");
    for (const [k, val] of Object.entries(v)) {
      if (k === "tools") (val as string[]).forEach(t => fd.append("tools", t));
      else fd.append(k, String(val));
    }
    fd.append("page", location.pathname);
    fd.append("campaign", campaign);
    fd.append("resume", file, file.name);

    setProgress(0);
    setFailCode("");
    setStatus("sending");
    try {
      fd.append("took", String(await fillTime(opened.current)));
      const { status: code, data } = await post(fd, setProgress);
      if (code >= 200 && code < 300 && data.ok) {
        setStatus("done");
        if (!v.trap) track("job_application", { form: "careers" }); // the server answers "ok" to a bot too
        requestAnimationFrame(() => {
          thanks.current?.focus({ preventScroll: true });
          thanks.current?.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" });
        });
      } else if ((code === 422 || code === 413) && data.errors) {
        const errs = data.errors as Errs;
        setServerErrors(errs);
        if (errs.resume && !errs.name && !errs.email) {
          setFile(null);
          setFileError(errs.resume);
        }
        setStatus("idle");
      } else {
        setFailCode(String(data.code || ""));
        setStatus(code === 429 ? "slow" : "failed");
      }
    } catch {
      setStatus("failed");
    }
  };

  const reset = () => {
    setV({ ...EMPTY, area: v.area });
    setFile(null);
    setFileError("");
    setProgress(0);
    setTouched({});
    setServerErrors({});
    setStatus("idle");
    /* the form is taller than the thank-you card, so bring its top back into view (measured from the section above, which does not stick) */
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const above = formRef.current?.closest("section")?.previousElementSibling;
        if (above) scrollTo({ top: above.getBoundingClientRect().bottom + scrollY - 24, behavior: reduced() ? "auto" : "smooth" });
      }),
    );
  };

  if (status === "done") {
    const first = v.name.trim().split(/\s+/)[0];
    return (
      <div className="form done rv in" role="status">
        <span className="tick" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h2 ref={thanks} tabIndex={-1}>
          Thank you, {first}.
        </h2>
        <p>
          Your application{file ? ` and ${file.name}` : ""} reached our team. If there is a fit, someone will contact you on the email or phone number you shared.
        </p>
        <div className="acts">
          <a className="btn solid" href="/courses">
            See our courses
          </a>
          <button className="btn" type="button" onClick={reset}>
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="form rv" ref={formRef} noValidate onSubmit={submit} aria-label="Job application form">
      <div className="form-head">
        <h2>Apply in a minute</h2>
        <p>Pick where you would like to work. Fields change to fit.</p>
      </div>

      <fieldset className="kinds" data-field="area">
        <legend>Where would you fit?</legend>
        <div className="chips areapick" role="radiogroup" aria-describedby="ap-area-hint">
          {AREAS.map(a => (
            <label key={a.id} className={`chip${v.area === a.id ? " on" : ""}`}>
              <input
                type="radio"
                name="area"
                value={a.id}
                checked={v.area === a.id}
                onChange={() => setV(p => ({ ...p, area: a.id, position: a.id === p.area ? p.position : "", tools: [] }))}
              />
              <span>{a.label}</span>
            </label>
          ))}
        </div>
        <p className="areahint" id="ap-area-hint" key={v.area}>
          {area.hint}
        </p>
        {v.position && (
          <p className="applyfor">
            <span>
              Applying for <b>{v.position}</b>
            </span>
            <button type="button" onClick={() => set("position", "")} aria-label={`Clear ${v.position}`}>
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="m2.5 2.5 7 7m0-7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </p>
        )}
      </fieldset>

      <div className="grid">
        <Field id="name" label="Full name" error={shown("name")}>
          <input {...text("name")} type="text" name="name" autoComplete="name" placeholder="Your name" maxLength={80} />
        </Field>
        <Field id="phone" label="Phone or WhatsApp" error={shown("phone")}>
          <input {...text("phone")} type="tel" name="phone" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" maxLength={24} />
        </Field>
        <Field id="email" label="Email" error={shown("email")} className="wide">
          <input {...text("email")} type="email" name="email" autoComplete="email" placeholder="yourname@email.com" maxLength={120} />
        </Field>
      </div>

      {/* fields that depend on the area; the key restarts the entrance each time */}
      <div className="grid dyn" key={v.area}>
        {v.area === "teaching" && (
          <Field id="subject" label="What would you teach?" error={shown("subject")} className="wide">
            <input {...text("subject")} type="text" name="subject" placeholder="e.g. Digital marketing, Python, data analytics" maxLength={120} />
          </Field>
        )}
        {v.area === "admissions" && (
          <Field id="languages" label="Languages you speak" optional error={shown("languages")} className="wide">
            <input {...text("languages")} type="text" name="languages" placeholder="e.g. English, Hindi, Kannada" maxLength={120} />
          </Field>
        )}
        {v.area === "intern" && (
          <>
            <Field id="college" label="College or university" error={shown("college")}>
              <input {...text("college")} type="text" name="college" autoComplete="organization" placeholder="Where you study" maxLength={120} />
            </Field>
            <Field id="gradYear" label="Graduating in" error={shown("gradYear")}>
              <Select {...pick("gradYear")} options={GRAD_YEARS} />
            </Field>
          </>
        )}
        {v.area === "other" && (
          <Field id="role" label="What kind of work do you have in mind?" error={shown("role")} className="wide">
            <input {...text("role")} type="text" name="role" placeholder="e.g. Community manager, video editor" maxLength={120} />
          </Field>
        )}
        {toolSet && (
          <div className="fld wide" data-field="tools">
            <span className="lbl" id="ap-tools-l">
              Tools you use <em>Optional</em>
            </span>
            <div className="chips" role="group" aria-labelledby="ap-tools-l">
              {toolSet.map(t => {
                const on = v.tools.includes(t);
                return (
                  <label key={t} className={`chip${on ? " on" : ""}`}>
                    <input type="checkbox" checked={on} onChange={() => set("tools", on ? v.tools.filter(x => x !== t) : [...v.tools, t])} />
                    <span>{t}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
        {v.area !== "intern" && (
          <Field id="experience" label="Experience" optional error={shown("experience")} className="wide">
            <Select {...pick("experience")} options={EXPERIENCE} />
          </Field>
        )}
        <Field id="link" label="LinkedIn, portfolio or GitHub" optional error={shown("link")} className="wide">
          <input {...text("link")} type="text" name="link" inputMode="url" placeholder="linkedin.com/in/yourname" maxLength={200} />
        </Field>
      </div>

      <div className={`fld wide resume${shown("resume") ? " bad" : ""}`} data-field="resume">
        <label htmlFor="ap-resume" className="lbl">
          Your resume
        </label>
        <ResumeDrop id="ap-resume" file={file} error={shown("resume")} missing={!file && !fileError} phase={phase} progress={progress} onPick={pickFile} onClear={clearFile} />
      </div>

      <Field id="note" label="Anything else we should know?" optional error={shown("note")} hint={`${v.note.length}/1500`}>
        <textarea {...text("note")} name="note" rows={4} placeholder="A line about you, what you have built, or when you could start…" maxLength={1500} />
      </Field>

      {/* hidden from people; bots fill it in and are quietly dropped */}
      <div className="trap" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="ssi_ref" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" data-bwignore value={v.trap} onChange={e => set("trap", e.target.value)} />
        </label>
      </div>

      <div className={`agree${shown("consent") ? " bad" : ""}`} data-field="consent">
        <label>
          <input
            type="checkbox"
            id="ap-consent"
            name="consent"
            checked={v.consent}
            onChange={e => {
              set("consent", e.target.checked);
              touch("consent");
            }}
            aria-describedby={shown("consent") ? "ap-consent-err" : undefined}
          />
          <i aria-hidden="true" />
          <span>
            I agree that SkillSync may use these details and my resume to consider my application, as set out in the{" "}
            <a href="/privacy" target="_blank" rel="noopener">
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {shown("consent") && (
          <p className="err" id="ap-consent-err">
            {shown("consent")}
          </p>
        )}
      </div>

      <div className="send">
        <button className="btn solid" type="submit" disabled={status === "sending"} aria-busy={status === "sending"}>
          {status === "sending" ? (progress >= 1 ? "Sending…" : `Uploading ${Math.round(progress * 100)}%`) : "Send my application"}
        </button>
        <p>{file ? `${file.name} (${prettySize(file.size)}) goes straight to our team.` : "Your resume goes straight to our team. We never share it."}</p>
      </div>

      <div className="status" role="status" aria-live="polite">
        {(status === "failed" || status === "slow") && (
          <div className="fail">
            <b>
              {status === "slow"
                ? "That was a few applications in a short time."
                : failCode === "not_configured"
                  ? "Our application form isn’t switched on yet."
                  : "We couldn’t send that just now."}
            </b>
            <p>
              {status === "slow"
                ? "Please wait a few minutes, or email us directly. Your answers are still here."
                : "Your answers are still here. You can try again, or email your resume to us and we will take it from there."}
            </p>
            <div className="acts">
              <a className="pill-link" href={mailto()}>
                Email {CONTACT.careersEmail}
              </a>
              <a className="pill-link" {...privateWhatsApp(`Hi SkillSync, I'd like to apply (${v.position || areaLabel(v.area)}). My name is ${v.name || "(name)"}.`)}>
                WhatsApp us
              </a>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
