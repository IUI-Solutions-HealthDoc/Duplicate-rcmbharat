import Reveal from "./Reveal";
import { TargetIcon, EyeIcon } from "./icons";

import { getContent } from "@/lib/content";

export default async function MissionVision() {
  const { mission, vision } = await getContent("about");
  return (
    <section className="border-y border-line bg-bg-soft py-24">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-6 px-8 md:grid-cols-2">
        <Reveal className="flex flex-col border border-line bg-paper p-9 shadow-soft">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg-soft text-teal-mid">
            <TargetIcon className="h-5 w-5" />
          </span>
          <h2 className="mt-6 font-display text-2xl font-medium text-teal-deep">
            {mission.title}
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">
            {mission.text}
          </p>
        </Reveal>

        <Reveal className="flex flex-col border border-line bg-paper p-9 shadow-soft">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg-soft text-teal-mid">
            <EyeIcon className="h-5 w-5" />
          </span>
          <h2 className="mt-6 font-display text-2xl font-medium text-teal-deep">
            {vision.title}
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">
            {vision.text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
