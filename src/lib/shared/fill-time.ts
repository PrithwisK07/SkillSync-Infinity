/* The browser half of the fill-time check in form-guard.ts. It waits out the difference for someone very quick
   (autofill, say), so a real person can never be mistaken for a script. */
const WAIT_MS = 2_500;

/** Milliseconds since the form opened, never less than WAIT_MS. `opened` comes from performance.now(). */
export async function fillTime(opened: number): Promise<number> {
  const left = WAIT_MS - (performance.now() - opened);
  if (left > 0) await new Promise(r => setTimeout(r, left));
  return Math.round(performance.now() - opened);
}
