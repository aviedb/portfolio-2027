import { contact } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { Eyebrow, h2Class } from "./ui/SectionHeader";

// Grid: every vertical size here is a multiple of the 24px editor line.
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="flex flex-wrap gap-12 py-12 sm:pt-[72px] sm:pb-24"
    >
      <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-6">
        <div>
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <h2 id="contact-title" className={h2Class}>
            {contact.title}
          </h2>
        </div>
        <p className="max-w-[360px] text-soft">{contact.intro}</p>
        <dl className="font-mono text-xs">
          {contact.channels.map((channel) => (
            <div key={channel.label} className="flex gap-3">
              <dt className="w-[72px] shrink-0 text-muted">{channel.label}</dt>
              <dd className="min-w-0 truncate">
                <a
                  href={channel.href}
                  {...(channel.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {channel.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <ContactForm />
    </section>
  );
}
