/**
 * Tells screen readers a link opens a new tab. The words are CSS content, so they
 * don't end up in the heading or link text that search engines read.
 */
export function NewTabHint() {
  return <span className="sr-only before:content-['_(opens_in_a_new_tab)']" />;
}
