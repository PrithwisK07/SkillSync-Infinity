"use client";

import { useEffect, useRef, useState } from "react";
import { RESUME_ACCEPT, RESUME_MAX_BYTES, prettySize, resumeExt } from "@/lib/careers/schema";

export type Phase = "idle" | "sending" | "done";

/* The resume picker. It is one control with several looks, shown through data-state:
   idle (dashed ring marching), armed (a file is being dragged anywhere over the page), over (it is above the
   zone), error (shakes, says why), ready (a file card with a quick scan sweep), sending (a progress bar fills
   as the file uploads) and done. The real <input type="file"> sits invisibly over the zone, so clicking,
   keyboard (Enter or Space), screen readers and drag and drop all use the browser's own behaviour. */
export default function ResumeDrop({
  id,
  file,
  error,
  missing,
  phase,
  progress,
  onPick,
  onClear,
}: {
  id: string;
  file: File | null;
  error?: string;
  /** the error is only that nothing has been added yet (not a rejected file) */
  missing?: boolean;
  phase: Phase;
  /** 0 to 1 while uploading */
  progress: number;
  onPick: (f: File) => void;
  onClear: () => void;
}) {
  const zone = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [armed, setArmed] = useState(false);

  /* the latest props for the window listeners below, which are attached once */
  const live = useRef({ onPick, locked: phase !== "idle" });
  live.current = { onPick, locked: phase !== "idle" };

  /* A file dragged anywhere on the page lights the zone up, and dropping it anywhere on the page picks it,
     so a slightly missed drop never makes the browser open the file in the tab instead. */
  useEffect(() => {
    let depth = 0;
    const hasFiles = (e: DragEvent) => Array.from(e.dataTransfer?.types || []).includes("Files");
    const enter = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      depth++;
      if (!live.current.locked) setArmed(true);
    };
    const leave = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      depth = Math.max(0, depth - 1);
      if (!depth) {
        setArmed(false);
        setOver(false);
      }
    };
    const dragover = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = live.current.locked ? "none" : "copy";
      setOver(!live.current.locked && !!zone.current?.contains(e.target as Node));
    };
    const drop = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      depth = 0;
      setArmed(false);
      setOver(false);
      const f = e.dataTransfer?.files?.[0];
      if (f && !live.current.locked) {
        live.current.onPick(f);
        zone.current?.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      }
    };
    addEventListener("dragenter", enter);
    addEventListener("dragleave", leave);
    addEventListener("dragover", dragover);
    addEventListener("drop", drop);
    return () => {
      removeEventListener("dragenter", enter);
      removeEventListener("dragleave", leave);
      removeEventListener("dragover", dragover);
      removeEventListener("drop", drop);
    };
  }, []);

  const state = phase === "done" ? "done" : phase === "sending" ? "sending" : file ? "ready" : over ? "over" : error ? "error" : "idle";
  const ext = file ? resumeExt(file.name) : null;
  const pct = Math.round(progress * 100);
  const sentWaiting = phase === "sending" && progress >= 1;

  const announce =
    state === "ready" && file
      ? `Resume added: ${file.name}, ${prettySize(file.size)}.`
      : state === "sending"
        ? sentWaiting
          ? "Sending to our team."
          : `Uploading, ${pct} percent.`
        : state === "done"
          ? "Resume sent."
          : error || "";

  return (
    <>
      <div ref={zone} className={`drop${armed ? " armed" : ""}`} data-state={state}>
        <svg className="ring" aria-hidden="true">
          <rect x="0" y="0" width="100%" height="100%" rx="27" />
        </svg>

        <input
          ref={input}
          id={id}
          className="drop-input"
          type="file"
          name="resume"
          accept={RESUME_ACCEPT}
          disabled={phase !== "idle"}
          tabIndex={file ? -1 : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-note`}
          onChange={e => {
            const f = e.target.files?.[0];
            if (f) onPick(f);
            e.target.value = ""; // so picking the same file again still fires
          }}
        />

        {file ? (
          <div className="fcard" key={`${file.name}-${file.size}-${file.lastModified}`}>
            <span className={`badge ${ext || ""}`} aria-hidden="true">
              {(ext || "file").toUpperCase()}
            </span>
            <div className="fmeta">
              <b title={file.name}>{file.name}</b>
              <span>
                {prettySize(file.size)}
                {state === "ready" && (
                  <>
                    <i className="dotsep" aria-hidden="true" />
                    <svg className="okmark" viewBox="0 0 12 12" aria-hidden="true">
                      <path d="m2.5 6.4 2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Ready to send
                  </>
                )}
                {state === "sending" && (
                  <>
                    <i className="dotsep" aria-hidden="true" />
                    {sentWaiting ? "Sending to our team…" : `Uploading ${pct}%`}
                  </>
                )}
                {state === "done" && (
                  <>
                    <i className="dotsep" aria-hidden="true" />
                    Sent
                  </>
                )}
              </span>
            </div>
            <div className="fact">
              {state === "ready" && (
                <>
                  <button type="button" className="fbtn" onClick={() => input.current?.click()}>
                    Replace
                  </button>
                  <button type="button" className="fbtn x" onClick={onClear} aria-label={`Remove ${file.name}`}>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="m2.5 2.5 7 7m0-7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </button>
                </>
              )}
              {state === "done" && (
                <span className="fdone" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              )}
            </div>
            {state === "ready" && <span className="scan" aria-hidden="true" />}
            <span className={`bar${sentWaiting ? " wait" : ""}`} aria-hidden="true">
              <i style={{ "--p": state === "done" ? 1 : progress } as React.CSSProperties} />
            </span>
          </div>
        ) : (
          <div className="drop-in" key={state === "error" ? error : armed ? "armed" : state}>
            <span className="drop-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4.5 14.5v3a2.5 2.5 0 0 0 2.5 2.5h10a2.5 2.5 0 0 0 2.5-2.5v-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <b className="drop-t">
              {over ? "Release to add it" : armed ? "Drop it right here" : error ? (missing ? "Add your resume" : "Try another file") : "Drop your resume here"}
            </b>
            {error && !over && !armed ? (
              <span className="drop-err">{error}</span>
            ) : (
              <span className="drop-s">
                or <u>browse your files</u>
              </span>
            )}
            <span className="drop-n" id={`${id}-note`}>
              PDF, DOC or DOCX, up to {prettySize(RESUME_MAX_BYTES)}
            </span>
          </div>
        )}
        {file && <span hidden id={`${id}-note`} />}
      </div>
      <p className="sr" role="status" aria-live="polite">
        {announce}
      </p>
    </>
  );
}
