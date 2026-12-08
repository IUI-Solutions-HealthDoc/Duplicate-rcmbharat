import Image from "next/image";
import Reveal from "./Reveal";
import type { Leader } from "@/lib/leadership";

export default function LeadershipMessage({
  heading,
  name,
  title,
  paragraphs,
  image,
  orientation = "portrait",
}: Leader) {
  const isLandscape = orientation === "landscape";
  const photo = image?.trim() || "";
  const hasImage = Boolean(photo);

  return (
    <Reveal className="overflow-hidden rounded-md border border-line bg-paper shadow-soft">
      <div
        className={`flex ${
          !hasImage
            ? "flex-col"
            : isLandscape
            ? "flex-col"
            : "flex-col md:flex-row md:items-stretch"
        }`}
      >
        {/* Photo Container - Rendered only if image exists */}
        {hasImage && (
          <div
            className={`relative overflow-hidden flex-none ${
              isLandscape
                ? "w-full aspect-[16/9] sm:aspect-[2/1]"
                : "w-full min-h-[340px] sm:min-h-[400px] md:min-h-full md:w-[300px] lg:w-[340px]"
            }`}
          >
            <Image
              src={photo}
              alt={name}
              fill
              className={`transition-transform duration-500 hover:scale-[1.03] ${
                isLandscape
                  ? "object-cover object-[center_30%]"
                  : "object-cover object-top"
              }`}
              sizes={
                isLandscape
                  ? "(max-width: 960px) 100vw, 960px"
                  : "(max-width: 768px) 100vw, 340px"
              }
            />
            <div
              className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A2540]/90 via-[#0A2540]/30 to-transparent p-4 ${
                isLandscape ? "hidden" : "md:hidden"
              }`}
            >
              <p className="font-display text-xl font-medium text-[#F4F7F5]">
                {name}
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-gold-soft">
                {title}
              </p>
            </div>
          </div>
        )}

        {/* Content Container */}
        <div className={`flex flex-1 flex-col justify-between ${!hasImage ? "p-8 sm:p-10" : "p-6 sm:p-8"}`}>
          <div>
            <div className="border-b border-line-soft pb-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-4 before:bg-gold before:content-['']">
                {heading}
              </span>
              <h3 className="mt-1 font-display text-2xl font-semibold text-teal-deep">
                {name}
              </h3>
              {(!hasImage || isLandscape) && (
                <p className="mt-0.5 font-mono text-[11.5px] uppercase tracking-[0.08em] text-gold">
                  {title}
                </p>
              )}
            </div>

            <div className="mt-5 space-y-4">
              {paragraphs.map((p, i) => (
                <p key={i} className="text-[15px] leading-relaxed text-ink-soft">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <p className="mt-8 border-t border-line-soft pt-4 font-mono text-[11.5px] uppercase tracking-[0.06em] text-ink-soft">
            Warm Regards, <span className="font-semibold text-teal-deep">{name}</span>
          </p>
        </div>
      </div>
    </Reveal>
  );
}