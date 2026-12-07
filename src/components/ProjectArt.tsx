import { deckArt, type Project, type ProjectArt as ArtKind } from "@/content/site";
import { Icon } from "./ui/Icon";
import { chipClass } from "./ui/chip";

/**
 * Built-in project illustrations, used until a project has a screenshot.
 * Each one fills its parent (the parent decides the height).
 *
 * `data-art` marks purely pictorial art: its tiny labels aren't expected to sit
 * on the editor's line grid. The "window" mock-up is laid out on the grid.
 */
export function ProjectArt({ kind, project }: { kind: ArtKind; project: Project }) {
  switch (kind) {
    case "window":
      return <WindowArt project={project} />;

    case "phone":
      return <PhoneArt />;

    case "cutout":
      return (
        <div
          aria-hidden="true"
          data-art
          className="bg-checker flex flex-1 items-center justify-center"
        >
          <div className="h-[110px] w-[84px] rounded-[42px_42px_10px_10px] bg-text" />
        </div>
      );

    case "decks":
      return (
        <div aria-hidden="true" data-art className="flex flex-1 items-center bg-raised">
          <div className="relative h-[168px] w-full overflow-hidden">
            <div className="absolute top-[30px] left-[22%] h-24 w-[56%] -rotate-7 rounded-xs border border-line-heavy bg-line" />
            <div className="absolute top-[34px] left-[22%] h-24 w-[56%] rotate-4 rounded-xs border border-line-heavy bg-sheet" />
            <div className="absolute top-10 left-[22%] flex h-24 w-[56%] flex-col gap-1.5 rounded-xs bg-text p-3">
              <span className="font-mono text-[9px] leading-[1.6] text-dim">{deckArt.code}</span>
              <span className="font-display text-[15px] leading-[1.1] font-bold text-bg">
                {deckArt.title}
              </span>
              <span className="h-1 w-2/5 rounded-xs bg-accent" />
            </div>
          </div>
        </div>
      );

    case "site":
      return (
        <div
          aria-hidden="true"
          data-art
          className="flex flex-1 items-center justify-center bg-raised p-5"
        >
          <div className="flex w-full max-w-[220px] flex-col gap-1.5 rounded-panel border border-line-heavy bg-inset p-2.5">
            <div className="flex gap-1">
              <span className="size-1.5 rounded-full bg-line-heavy" />
              <span className="size-1.5 rounded-full bg-line-heavy" />
              <span className="size-1.5 rounded-full bg-line-heavy" />
            </div>
            <div className="flex gap-1.5">
              <div className="h-[70px] w-[26%] rounded-xs bg-chip" />
              <div className="flex flex-1 flex-col gap-[5px]">
                <div className="h-3.5 w-4/5 rounded-xs bg-text" />
                <div className="h-3.5 w-[55%] rounded-xs bg-accent" />
                <div className="h-1 w-[90%] rounded-xs bg-line-strong" />
                <div className="h-1 w-[70%] rounded-xs bg-line-strong" />
              </div>
            </div>
          </div>
        </div>
      );
  }
}

/**
 * Mobile-app mock-up: a phone in front of a tilted second phone. It scales with
 * the space it gets (136px tall in a small card, up to 400px in a tall bento tile).
 */
function PhoneArt() {
  return (
    <div
      aria-hidden="true"
      data-art
      className="flex flex-1 items-center justify-center overflow-hidden bg-raised py-4"
    >
      <div className="relative aspect-[9/19] h-full max-h-[400px] min-h-[136px]">
        {/* Second phone, tilted behind */}
        <div className="absolute inset-0 translate-x-[34%] translate-y-[4%] rotate-[9deg] rounded-[18%/8.5%] border border-line-heavy bg-sheet" />

        {/* Front phone */}
        <div className="absolute inset-0 flex flex-col rounded-[18%/8.5%] border border-line-heavy bg-inset p-[6%]">
          <div className="flex flex-1 flex-col gap-[5%] overflow-hidden rounded-[13%/6%] bg-chip px-[10%] pt-[8%] pb-[7%]">
            {/* Dynamic island */}
            <div className="mx-auto h-[3.5%] w-[36%] shrink-0 rounded-full bg-bg" />
            {/* Title + hero card + list rows */}
            <div className="mt-[4%] h-[4%] w-3/5 shrink-0 rounded-xs bg-text" />
            <div className="h-[24%] shrink-0 rounded-[8%/12%] bg-accent" />
            <div className="h-[3%] w-full shrink-0 rounded-xs bg-line-heavy" />
            <div className="h-[3%] w-4/5 shrink-0 rounded-xs bg-line-heavy" />
            <div className="h-[3%] w-11/12 shrink-0 rounded-xs bg-line-heavy" />
            {/* Tab bar */}
            <div className="mt-auto flex shrink-0 justify-around">
              <span className="aspect-square w-[9%] rounded-full bg-accent" />
              <span className="aspect-square w-[9%] rounded-full bg-line-heavy" />
              <span className="aspect-square w-[9%] rounded-full bg-line-heavy" />
              <span className="aspect-square w-[9%] rounded-full bg-line-heavy" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** App-window mock-up (grid-aligned: 24px title bar, 24px paddings, chip rows). */
function WindowArt({ project }: { project: Project }) {
  const mock = project.windowMock;

  return (
    <div aria-hidden="true" className="bg-grid min-w-0 flex-1 px-4 py-6 sm:px-6">
      <div className="frame frame-strong overflow-hidden rounded-panel bg-inset">
        <div className="rule-b flex h-6 items-center gap-1.5 px-3">
          <span className="size-2 rounded-full bg-line-heavy" />
          <span className="size-2 rounded-full bg-line-heavy" />
          <span className="size-2 rounded-full bg-line-heavy" />
          <span className="ml-2 font-mono text-2xs text-muted">{project.name}</span>
        </div>
        <div className="flex flex-col gap-6 px-[22px] py-6">
          <div className="flex flex-col items-center rounded-panel px-4 py-6 text-center outline-[1.5px] outline-offset-[-1.5px] outline-line-heavy outline-dashed">
            <span className="flex h-6 items-center">
              <Icon name="upload" size={22} className="text-accent" />
            </span>
            <span className="font-display text-[18px] font-semibold">
              {mock?.dropTitle ?? project.name}
            </span>
            {mock?.dropHint && (
              <span className="font-mono text-2xs text-muted">{mock.dropHint}</span>
            )}
          </div>
          {mock && mock.actions.length > 0 && (
            <div className="flex flex-wrap gap-x-1.5 font-mono text-2xs">
              {mock.actions.map((action) => (
                <span
                  key={action}
                  className={`${chipClass} ${
                    action === mock.highlightedAction ? "bg-accent text-bg" : "bg-chip text-text"
                  }`}
                >
                  {action}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
