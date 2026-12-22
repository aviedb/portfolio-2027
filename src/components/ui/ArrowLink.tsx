import Link from "next/link";
import type { IconName } from "@/content/site";
import { Icon } from "./Icon";
import { NewTabHint } from "./NewTabHint";

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
  icon?: Extract<IconName, "arrow-right" | "arrow-up-right">;
};

const className =
  "relative inline-flex h-6 items-center gap-2 font-mono text-xs no-underline before:absolute before:inset-x-0 before:-inset-y-3";

/**
 * Mono text link with a trailing arrow. It takes exactly one 24px editor line;
 * an invisible pseudo-element stretches the hit area to 48px without moving anything.
 * Internal paths ("/…") use next/link; external URLs open in a new tab.
 */
export function ArrowLink({ href, children, icon = "arrow-right" }: ArrowLinkProps) {
  const content = (
    <>
      {children}
      <Icon name={icon} size={14} strokeWidth={2} />
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
      {external && <NewTabHint />}
    </a>
  );
}
