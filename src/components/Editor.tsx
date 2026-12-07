import { LineNumbers } from "./LineNumbers";

type EditorProps = {
  /** Number of gutter lines to show. Omit to number the whole column. */
  lines?: number;
  children: React.ReactNode;
};

/**
 * The main "file" panel: line-number gutter + content.
 * Content must keep every vertical size a multiple of 24px so it lines up with
 * the gutter (see the line-grid helpers in globals.css).
 */
export function Editor({ lines, children }: EditorProps) {
  return (
    <main id="content" className="flex min-w-0 pt-6">
      <LineNumbers count={lines} />
      <div className="flex min-w-0 flex-1 flex-col pr-5 pl-3 sm:pr-8 sm:pl-6 xl:pr-14 xl:pl-8">
        {children}
      </div>
    </main>
  );
}
