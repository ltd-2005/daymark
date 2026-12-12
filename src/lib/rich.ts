/** Turns **phrase** in a data string into a highlighted <strong>. Everything else is escaped. */
/** Same text with the ** marks removed, for meta tags and captions. */
export function plain(text: string): string {
  return text.replace(/\*\*/g, '');
}

export function rich(text: string): string {
  const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(/\*\*(.+?)\*\*/g, '<strong class="hl">$1</strong>');
}
