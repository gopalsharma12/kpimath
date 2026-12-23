/** Copy text. Inside another site's iframe the clipboard API can be blocked, so fall back to the older copy command. */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const back = document.activeElement as HTMLElement | null;
    const area = document.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { /* not supported */ }
    area.remove();
    back?.focus({ preventScroll: true });
    return ok;
  }
}
