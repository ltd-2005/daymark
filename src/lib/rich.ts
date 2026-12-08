/** Turns **phrase** in a data string into a highlighted <strong>. Everything else is escaped. */
export function rich(text: string): string {
  const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(/\*\*(.+?)\*\*/g, '<strong class="hl">$1</strong>');
}
