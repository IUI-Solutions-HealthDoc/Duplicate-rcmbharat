import Reveal from "./Reveal";
import { MailIcon, PhoneIcon, MapPinIcon } from "./icons";
import { getContent } from "@/lib/content";

const icons = [MailIcon, PhoneIcon, MapPinIcon];

export default async function ContactInfo() {
  const { cards: items } = await getContent("contact");
  return (
    <Reveal className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => {
        const Icon = icons[i % icons.length];
        const content = (
          <>
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg-soft text-teal-mid">
              <Icon className="h-5 w-5" />
            </span>
            <span className="mt-4 block font-mono text-[11.5px] uppercase tracking-[0.08em] text-ink-soft">
              {item.label}
            </span>
            <span className="mt-1 block text-[15px] font-semibold text-ink">
              {item.value}
            </span>
          </>
        );

        return item.href ? (
          <a
            key={i}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="group border border-line bg-paper p-6 transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-teal-mid hover:shadow-soft"
          >
            {content}
          </a>
        ) : (
          <div key={i} className="border border-line bg-paper p-6">
            {content}
          </div>
        );
      })}
    </Reveal>
  );
}
