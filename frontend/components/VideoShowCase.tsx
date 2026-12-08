"use client";

import { useRef, useState } from "react";
import Reveal from "./Reveal";
import type { Content } from "@/lib/content";

type Language = "en" | "hi";

interface VideoItem {
  src: string;
  poster: string;
  label: string;
}

export default function VideoShowcase({ content }: { content: Content["about"]["video"] }): React.ReactElement {
  const videos: Record<Language, VideoItem> = {
    en: { src: content.englishVideo, poster: content.poster, label: "English" },
    hi: { src: content.hindiVideo, poster: content.poster, label: "Hindi" },
  };
  const [language, setLanguage] = useState<Language>("en");
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeVideo = videos[language];

  function handleLanguageChange(nextLanguage: Language) {
    if (nextLanguage === language) return;

    setLanguage(nextLanguage);

    // Reset the video when switching languages.
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }

  return (
    <section className="border-y border-line bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Section Header */}
        <Reveal className="mx-auto mb-10 max-w-[900px] text-center sm:mb-12">
          <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
            {content.eyebrow}
          </span>

          <h2 className="mt-4 font-display text-[clamp(28px,3.2vw,42px)] font-medium leading-tight text-teal-deep">
            {content.title}
          </h2>

          <p className="mx-auto mt-4 max-w-[680px] text-[15px] leading-7 text-ink-soft sm:text-base">
            {content.description}
          </p>
        </Reveal>

        {/* Language Toggle */}
        <div className="mb-7 flex flex-col items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
            Choose your language
          </span>

          <div
            className="inline-flex rounded-full border border-line bg-bg p-1"
            role="group"
            aria-label="Choose video language"
          >
            <button
              type="button"
              onClick={() => handleLanguageChange("en")}
              aria-pressed={language === "en"}
              className={`min-w-[112px] rounded-full px-5 py-2.5 text-sm transition-all duration-300 ${
                language === "en"
                  ? "bg-teal-mid text-white shadow-sm"
                  : "text-ink-soft hover:text-teal-deep"
              }`}
            >
              English
            </button>

            <button
              type="button"
              onClick={() => handleLanguageChange("hi")}
              aria-pressed={language === "hi"}
              className={`min-w-[112px] rounded-full px-5 py-2.5 text-sm transition-all duration-300 ${
                language === "hi"
                  ? "bg-teal-mid text-white shadow-sm"
                  : "text-ink-soft hover:text-teal-deep"
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>

        {/* Single Video — 75% width on desktop */}
        <Reveal className="mx-auto w-full overflow-hidden border border-line bg-black shadow-soft md:w-11/12 lg:w-3/4">
          <div className="relative aspect-video w-full overflow-hidden bg-black">
            <video
              key={activeVideo.src}
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-contain"
              controls
              playsInline
              preload="metadata"
              poster={activeVideo.poster}
              aria-label={`RCM Bharat company video in ${activeVideo.label}`}
            >
              <source src={activeVideo.src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </Reveal>

        <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft">
          Now playing: {activeVideo.label}
        </p>
      </div>
    </section>
  );
}
