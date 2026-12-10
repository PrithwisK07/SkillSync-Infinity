// @ts-nocheck
/* Custom dropdowns: every select inside a .filters bar gets a styled menu; the real select stays in the page (hidden) and keeps the value.
   Shared by the Journal and Courses pages; ported 1:1 from the original inline script. */
import { trackGlobalListeners } from "@/lib/dispose";

export function initDropdowns(): () => void {
  return trackGlobalListeners(() => {

  const CH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const OK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  let open = null, uid = 0;
  const instances = new Set();

  function enhance(sel) {
    if (sel.dataset.dd) return; sel.dataset.dd = '1';
    const id = 'dd' + (++uid), label = sel.closest('label');
    const name = label ? [...label.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim() : '';
    const wrap = document.createElement('span'); wrap.className = 'dd';
    wrap.innerHTML = `<button type="button" class="dd-b" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}"><span class="dd-v"></span>${CH}</button><ul class="dd-m" id="${id}" role="listbox" aria-label="${name}" hidden></ul>`;
    sel.after(wrap); sel.classList.add('dd-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    const btn = wrap.firstChild, menu = wrap.lastChild, val = btn.firstChild;
    let at = -1;

    const sync = () => { const o = sel.options[sel.selectedIndex]; val.textContent = o ? o.text : ''; btn.setAttribute('aria-label', name + ': ' + val.textContent); };
    const paint = () => {
      menu.innerHTML = [...sel.options].map((o, i) => `<li role="option" id="${id}-${i}" data-i="${i}" aria-selected="${i === sel.selectedIndex}">${o.text}${OK}</li>`).join('');
    };
    const point = i => {
      const items = menu.children; if (!items.length) return;
      at = (i + items.length) % items.length;
      [...items].forEach((li, k) => li.classList.toggle('act', k === at));
      btn.setAttribute('aria-activedescendant', items[at].id); items[at].scrollIntoView({ block: 'nearest' });
    };
    const show = () => {
      if (open && open !== api) open.hide();
      paint(); menu.hidden = false; btn.setAttribute('aria-expanded', 'true'); open = api; point(Math.max(0, sel.selectedIndex));
    };
    const hide = () => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.removeAttribute('aria-activedescendant'); if (open === api) open = null; };
    const pick = i => {
      if (sel.selectedIndex !== i) { sel.selectedIndex = i; sel.dispatchEvent(new Event('change', { bubbles: true })); }
      sync(); hide(); btn.focus();
    };
    const api = { hide, sync, wrap, sel };
    instances.add(api);

    btn.addEventListener('click', () => (menu.hidden ? show() : hide()));
    btn.addEventListener('keydown', e => {
      const isOpen = !menu.hidden;
      if (e.key === 'Escape' && isOpen) { e.preventDefault(); e.stopPropagation(); hide(); return; }
      if (e.key === 'Tab') { if (isOpen) hide(); return; }
      if (['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        if (!isOpen) { show(); return; }
        if (e.key === 'ArrowDown') point(at + 1);
        else if (e.key === 'ArrowUp') point(at - 1);
        else if (e.key === 'Home') point(0);
        else if (e.key === 'End') point(menu.children.length - 1);
        else pick(at);
      }
    });
    menu.addEventListener('pointermove', e => { const li = e.target.closest('li'); if (li) point(+li.dataset.i); });
    menu.addEventListener('click', e => { const li = e.target.closest('li'); if (li) pick(+li.dataset.i); });
    if (label) label.addEventListener('click', e => { if (!wrap.contains(e.target)) { e.preventDefault(); btn.focus(); menu.hidden ? show() : hide(); } });
    new MutationObserver(sync).observe(sel, { childList: true, characterData: true, subtree: true });
    sync();
  }

  const scan = () => {
    document.querySelectorAll('.filters select:not([data-dd])').forEach(enhance);
    instances.forEach(i => { if (!i.sel.isConnected) instances.delete(i); });
  };
  window.ddSync = () => instances.forEach(i => i.sync());
  document.addEventListener('pointerdown', e => { if (open && !open.wrap.contains(e.target)) open.hide(); });
  addEventListener('blur', () => open && open.hide());
  let queued = false;
  new MutationObserver(() => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; scan(); }); }).observe(document.body, { childList: true, subtree: true });
  scan();
  });
}
