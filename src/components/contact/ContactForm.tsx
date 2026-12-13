"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import {
  AGENCY_BUDGETS,
  AGENCY_SERVICES,
  CALL_TIMES,
  ENQUIRY_TYPES,
  OTHER_TOPICS,
  WHO_OPTIONS,
  validate,
  type ContactPayload,
  type EnquiryType,
  type FieldErrors,
} from "@/lib/contact/schema";
import { PROGRAM_GROUPS } from "@/data/contact";
import { CONTACT } from "@/lib/site";

type Values = {
  type: EnquiryType;
  name: string;
  phone: string;
  email: string;
  message: string;
  consent: boolean;
  program: string;
  who: string;
  callTime: string;
  company: string;
  website: string;
  services: string[];
  budget: string;
  topic: string;
  trap: string;
};

const EMPTY: Values = {
  type: "course",
  name: "",
  phone: "",
  email: "",
  message: "",
  consent: false,
  program: "",
  who: "",
  callTime: "",
  company: "",
  website: "",
  services: [],
  budget: "",
  topic: "",
  trap: "",
};

type Status = "idle" | "sending" | "done" | "failed" | "slow";

const COPY: Record<EnquiryType, { cta: string; note: string; msg: string; placeholder: string }> = {
  course: {
    cta: "Book my free call",
    note: "A free 15-minute counselling call. No spam, no pressure.",
    msg: "Your question",
    placeholder: "Anything you want us to know: your background, your goal, batch timing, fees…",
  },
  agency: {
    cta: "Send my brief",
    note: "Tell us about your business and we will come back with a plan and a quote.",
    msg: "What do you need help with?",
    placeholder: "What you sell, who you sell to, and what you want more of: leads, sales, footfall…",
  },
  other: {
    cta: "Send my message",
    note: "We read every message and reply within one working day.",
    msg: "Your message",
    placeholder: "Who you are, what you have in mind, and how we can help…",
  },
};

/* a line the WhatsApp fallback can send when the form itself could not */
function whatsappText(v: Values) {
  const bits = [
    `Hi SkillSync, I'm ${v.name || "(name)"}.`,
    v.type === "course" && (v.program ? `I'm interested in: ${v.program}.` : "I'd like help choosing a programme."),
    v.type === "agency" && `I'd like marketing help${v.services.length ? ` with ${v.services.join(", ")}` : ""}.`,
    v.type === "other" && (v.topic ? `About: ${v.topic}.` : "I have a partnership question."),
    v.message && v.message.trim(),
    v.phone && `My number: ${v.phone}`,
  ].filter(Boolean);
  return bits.join(" ");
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
      <label htmlFor={`cf-${id}`}>
        {label}
        {optional && <em>Optional</em>}
      </label>
      {children}
      {hint && !error && <p className="hint">{hint}</p>}
      {error && (
        <p className="err" id={`cf-${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [v, setV] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [serverErrors, setServerErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const thanks = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  /* links like /contact?type=agency or /contact?program=Data%20Science open the form already pointed the right way */
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const t = q.get("type");
    const program = q.get("program");
    setV(prev => ({
      ...prev,
      type: t === "agency" || t === "other" || t === "course" ? t : prev.type,
      program:
        program && PROGRAM_GROUPS.some(g => g.items.includes(program)) ? program : prev.program,
    }));
  }, []);

  const errors = useMemo<FieldErrors>(() => ({ ...validate(v as ContactPayload), ...serverErrors }), [v, serverErrors]);
  /* show an error once the field was left, or after a failed send */
  const shown = (k: keyof Values) => (touched[k] ? errors[k as keyof FieldErrors] : undefined);
  const touch = (k: keyof Values) => setTouched(t => (t[k] ? t : { ...t, [k]: true }));

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV(p => ({ ...p, [k]: val }));
    setServerErrors(e => (e[k as keyof FieldErrors] ? { ...e, [k]: undefined } : e));
    if (status === "failed" || status === "slow") setStatus("idle");
  };
  const text = (k: keyof Values) => ({
    id: `cf-${k}`,
    value: v[k] as string,
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set(k, e.target.value as never),
    onBlur: () => touch(k),
    "aria-invalid": shown(k) ? true : undefined,
    "aria-describedby": shown(k) ? `cf-${k}-err` : undefined,
  });

  const copy = COPY[v.type];
  const course = v.type === "course";

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const all = Object.fromEntries(Object.keys(v).map(k => [k, true])) as Partial<Record<keyof Values, boolean>>;
    setTouched(all);
    const bad = Object.keys(validate(v as ContactPayload))[0];
    if (bad) {
      const target = formRef.current?.querySelector<HTMLElement>(`[data-field="${bad}"] :is(input,select,textarea,button)`);
      target?.focus();
      target?.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      return;
    }
    setStatus("sending");
    const q = new URLSearchParams(location.search);
    const campaign = ["utm_source", "utm_medium", "utm_campaign"].map(k => q.get(k)).filter(Boolean).join(" / ");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, page: location.pathname, campaign }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("done");
        requestAnimationFrame(() => {
          thanks.current?.focus({ preventScroll: true });
          thanks.current?.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        });
      } else if (res.status === 422 && data.errors) {
        setServerErrors(data.errors);
        setStatus("idle");
      } else setStatus(res.status === 429 ? "slow" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  const reset = () => {
    setV({ ...EMPTY, type: v.type });
    setTouched({});
    setServerErrors({});
    setStatus("idle");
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
          We have your {course ? "request" : "message"}. {course ? "Someone from admissions will call or WhatsApp you" : "We will reply"}
          {" "}within one working day. For a faster answer during business hours, message us on WhatsApp.
        </p>
        <div className="acts">
          <a className="btn solid" href={`https://wa.me/919867394303?text=${encodeURIComponent(whatsappText(v))}`} target="_blank" rel="noopener">
            Message us on WhatsApp
          </a>
          <button className="btn" type="button" onClick={reset}>
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="form rv" ref={formRef} noValidate onSubmit={submit} aria-label="Enquiry form">
      <div className="form-head">
        <h2>Tell us what you need</h2>
        <p>Takes about a minute. Fields change to fit your question.</p>
      </div>

      <fieldset className="kinds" data-field="type">
        <legend>What is this about?</legend>
        <div className="kind-row" role="radiogroup">
          {ENQUIRY_TYPES.map(t => (
            <label key={t.id} className={`kind${v.type === t.id ? " on" : ""}`}>
              <input type="radio" name="type" value={t.id} checked={v.type === t.id} onChange={() => set("type", t.id)} />
              <b>{t.label}</b>
              <span>{t.hint}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid">
        <Field id="name" label="Full name" error={shown("name")}>
          <input {...text("name")} type="text" name="name" autoComplete="name" placeholder="Your name" maxLength={80} />
        </Field>
        <Field id="phone" label="Phone or WhatsApp" error={shown("phone")}>
          <input {...text("phone")} type="tel" name="phone" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" maxLength={24} />
        </Field>
        <Field id="email" label="Email" optional={course} error={shown("email")} className="wide">
          <input {...text("email")} type="email" name="email" autoComplete="email" placeholder="yourname@email.com" maxLength={120} />
        </Field>
      </div>

      {/* these fields change with the kind of enquiry; the key restarts the entrance each time */}
      <div className="grid dyn" key={v.type}>
        {v.type === "course" && (
          <>
            <Field id="program" label="Programme you are interested in" error={shown("program")} className="wide">
              <select {...text("program")} name="program">
                <option value="">Choose a programme</option>
                {PROGRAM_GROUPS.map(g => (
                  <optgroup key={g.label} label={g.label}>
                    {g.items.map(i => (
                      <option key={i} value={i}>
                        {i}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </Field>
            <Field id="who" label="I am a" optional error={shown("who")}>
              <select {...text("who")} name="who">
                <option value="">Select</option>
                {WHO_OPTIONS.map(o => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
            <Field id="callTime" label="Best time to call" optional error={shown("callTime")}>
              <select {...text("callTime")} name="callTime">
                <option value="">Select</option>
                {CALL_TIMES.map(o => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
          </>
        )}

        {v.type === "agency" && (
          <>
            <Field id="company" label="Business name" optional error={shown("company")}>
              <input {...text("company")} type="text" name="company" autoComplete="organization" placeholder="Your business" maxLength={120} />
            </Field>
            <Field id="website" label="Website or Instagram" optional error={shown("website")}>
              <input {...text("website")} type="text" name="website" inputMode="url" placeholder="yourbusiness.com" maxLength={160} />
            </Field>
            <div className={`fld wide${shown("services") ? " bad" : ""}`} data-field="services">
              <span className="lbl" id="cf-services-l">
                What do you need?
              </span>
              <div className="chips" role="group" aria-labelledby="cf-services-l" aria-describedby={shown("services") ? "cf-services-err" : undefined}>
                {AGENCY_SERVICES.map(s => {
                  const on = v.services.includes(s);
                  return (
                    <label key={s} className={`chip${on ? " on" : ""}`}>
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => {
                          set("services", on ? v.services.filter(x => x !== s) : [...v.services, s]);
                          touch("services");
                        }}
                      />
                      <span>{s}</span>
                    </label>
                  );
                })}
              </div>
              {shown("services") && (
                <p className="err" id="cf-services-err">
                  {shown("services")}
                </p>
              )}
            </div>
            <Field id="budget" label="Monthly budget" optional error={shown("budget")} className="wide">
              <select {...text("budget")} name="budget">
                <option value="">Select</option>
                {AGENCY_BUDGETS.map(o => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
          </>
        )}

        {v.type === "other" && (
          <>
            <Field id="company" label="Organisation" optional error={shown("company")}>
              <input {...text("company")} type="text" name="company" autoComplete="organization" placeholder="College, company or outlet" maxLength={120} />
            </Field>
            <Field id="topic" label="Closest topic" error={shown("topic")}>
              <select {...text("topic")} name="topic">
                <option value="">Select</option>
                {OTHER_TOPICS.map(o => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
          </>
        )}
      </div>

      <Field
        id="message"
        label={copy.msg}
        optional={course}
        error={shown("message")}
        hint={`${v.message.length}/2000`}
      >
        <textarea {...text("message")} name="message" rows={4} placeholder={copy.placeholder} maxLength={2000} />
      </Field>

      {/* hidden from people; bots fill it in and are quietly dropped */}
      <div className="trap" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website_url" tabIndex={-1} autoComplete="off" value={v.trap} onChange={e => set("trap", e.target.value)} />
        </label>
      </div>

      <div className={`agree${shown("consent") ? " bad" : ""}`} data-field="consent">
        <label>
          <input
            type="checkbox"
            id="cf-consent"
            name="consent"
            checked={v.consent}
            onChange={e => {
              set("consent", e.target.checked);
              touch("consent");
            }}
            aria-describedby={shown("consent") ? "cf-consent-err" : undefined}
          />
          <i aria-hidden="true" />
          <span>
            I agree to be contacted about SkillSync, as set out in the{" "}
            <a href="/privacy" target="_blank" rel="noopener">
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {shown("consent") && (
          <p className="err" id="cf-consent-err">
            {shown("consent")}
          </p>
        )}
      </div>

      <div className="send">
        <button className="btn solid" type="submit" disabled={status === "sending"} aria-busy={status === "sending"}>
          {status === "sending" ? "Sending…" : copy.cta}
        </button>
        <p>{copy.note}</p>
      </div>

      <div className="status" role="status" aria-live="polite">
        {(status === "failed" || status === "slow") && (
          <div className="fail">
            <b>{status === "slow" ? "That was a few enquiries in a short time." : "We couldn’t send that just now."}</b>
            <p>
              {status === "slow"
                ? "Please wait a few minutes, or reach us another way. Your answers are still here."
                : "Your answers are still here. You can try again, or reach us directly."}
            </p>
            <div className="acts">
              <a className="pill-link" href={`https://wa.me/919867394303?text=${encodeURIComponent(whatsappText(v))}`} target="_blank" rel="noopener">
                WhatsApp us this
              </a>
              <a className="pill-link" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Enquiry from the website")}&body=${encodeURIComponent(whatsappText(v))}`}>
                Email instead
              </a>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
