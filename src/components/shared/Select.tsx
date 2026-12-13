"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/* A styled dropdown for the forms, replacing the browser's own <select>. It follows the ARIA select-only
   combobox pattern: the button keeps focus, the arrow keys move through the list, Enter or Space picks,
   Escape closes, and typing a letter jumps to the matching option. Pass plain strings, or groups with a
   label and items. The first entry is the placeholder, which has the value "". */
export type SelectGroup = { label: string; items: readonly string[] };
type Entry = string | SelectGroup;
type Opt = { value: string; label: string };

const CHEVRON = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const TICK = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Select({
  id,
  value,
  onChange,
  onBlur,
  options,
  placeholder = "Select",
  invalid,
  describedBy,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  options: readonly Entry[];
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string;
}) {
  const flat = useMemo<Opt[]>(() => {
    const out: Opt[] = [{ value: "", label: placeholder }];
    for (const o of options) {
      if (typeof o === "string") out.push({ value: o, label: o });
      else o.items.forEach(i => out.push({ value: i, label: i }));
    }
    return out;
  }, [options, placeholder]);

  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const [at, setAt] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const typed = useRef({ s: "", t: 0 });
  const sel = Math.max(0, flat.findIndex(o => o.value === value));
  const menuId = `${id}-menu`;

  const show = (to = sel) => {
    const r = btn.current?.getBoundingClientRect();
    if (r) setUp(innerHeight - r.bottom < 320 && r.top > innerHeight - r.bottom);
    setAt(to);
    setOpen(true);
  };
  const hide = () => setOpen(false);
  const pick = (i: number) => {
    const o = flat[i];
    if (o && o.value !== value) onChange(o.value);
    hide();
    btn.current?.focus();
  };

  // close on a press anywhere else
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) hide();
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  // keep the highlighted option in view inside the list
  useEffect(() => {
    if (!open) return;
    const li = list.current?.querySelector<HTMLElement>(`[data-i="${at}"]`);
    const box = list.current;
    if (!li || !box) return;
    const top = li.offsetTop;
    if (top < box.scrollTop) box.scrollTop = top - 6;
    else if (top + li.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = top + li.offsetHeight - box.clientHeight + 6;
  }, [open, at]);

  const jump = (ch: string) => {
    const t = typed.current;
    const now = Date.now();
    t.s = now - t.t > 700 ? ch : t.s + ch;
    t.t = now;
    const q = t.s.toLowerCase();
    const n = flat.length;
    for (let k = 1; k <= n; k++) {
      const i = (at + (t.s.length > 1 ? 0 : 1) + k - 1) % n;
      if (i > 0 && flat[i].label.toLowerCase().startsWith(q)) return i;
    }
    return -1;
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") {
      if (open) hide();
      return;
    }
    if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        e.stopPropagation();
        hide();
      }
      return;
    }
    const nav = ["ArrowDown", "ArrowUp", "Home", "End", "Enter", " ", "PageDown", "PageUp"];
    if (nav.includes(e.key)) {
      e.preventDefault();
      if (!open) return show();
      const last = flat.length - 1;
      if (e.key === "ArrowDown") setAt(Math.min(last, at + 1));
      else if (e.key === "ArrowUp") setAt(Math.max(0, at - 1));
      else if (e.key === "PageDown") setAt(Math.min(last, at + 6));
      else if (e.key === "PageUp") setAt(Math.max(0, at - 6));
      else if (e.key === "Home") setAt(0);
      else if (e.key === "End") setAt(last);
      else pick(at);
      return;
    }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const i = jump(e.key);
      if (i >= 0) {
        if (!open) show(i);
        else setAt(i);
      }
    }
  };

  const item = (o: Opt, i: number) => (
    <div
      key={i}
      role="option"
      id={`${id}-o${i}`}
      data-i={i}
      aria-selected={i === sel}
      className={`${i === at ? "act " : ""}${i === 0 ? "none" : ""}`.trim() || undefined}
      onMouseEnter={() => setAt(i)}
      onClick={() => pick(i)}
    >
      <span>{o.label}</span>
      {TICK}
    </div>
  );

  let n = 0;
  const body: React.ReactNode[] = [item(flat[0], n++)];
  options.forEach((o, gi) => {
    if (typeof o === "string") body.push(item(flat[n], n++));
    else {
      const gid = `${id}-g${gi}`;
      body.push(
        <div key={gid} role="group" aria-labelledby={gid}>
          <span className="sel-g" id={gid}>
            {o.label}
          </span>
          {o.items.map(() => item(flat[n], n++))}
        </div>,
      );
    }
  });

  return (
    <div className={`sel${open ? " open" : ""}${up ? " up" : ""}`} ref={root}>
      <button
        ref={btn}
        type="button"
        id={id}
        className="sel-b"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-activedescendant={open ? `${id}-o${at}` : undefined}
        aria-labelledby={`${id}-l ${id}-v`}
        aria-invalid={invalid ? true : undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? hide() : show())}
        onKeyDown={onKey}
        onBlur={() => {
          if (!open) onBlur?.();
        }}
      >
        <span className={`sel-v${value ? "" : " empty"}`} id={`${id}-v`}>
          {flat[sel].label}
        </span>
        {CHEVRON}
      </button>
      <div
        ref={list}
        className="sel-m"
        id={menuId}
        role="listbox"
        aria-labelledby={`${id}-l`}
        hidden={!open}
        onMouseDown={e => e.preventDefault()}
      >
        {body}
      </div>
    </div>
  );
}
