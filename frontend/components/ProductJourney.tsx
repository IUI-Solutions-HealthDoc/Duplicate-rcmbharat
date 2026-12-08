'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Check, MoveRight } from 'lucide-react'
import type { Content } from '@/lib/content'

type Journey = Content['home']['journey']
type Stage = Journey['stages'][number] & { index: string }

/* =========================================================
   JOURNEY COPY
   ========================================================= */

function JourneyCopy({
  stage,
  active,
  reducedMotion,
  total,
}: {
  stage: Stage
  active: boolean
  reducedMotion: boolean
  total: number
}) {
  return (
    <div
      className={`
        absolute inset-0
        ${
          reducedMotion
            ? active
              ? 'opacity-100'
              : 'pointer-events-none opacity-0'
            : `
              transition-[opacity,transform]
              duration-1000
              ease-[cubic-bezier(0.22,1,0.36,1)]
              ${
                active
                  ? 'translate-y-0 opacity-100'
                  : 'pointer-events-none translate-y-8 opacity-0'
              }
            `
        }
      `}
    >
      {/* =================================================
          EYEBROW
      ================================================= */}

      <div className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-[#288DCD] md:mb-6">
        <MoveRight
          size={16}
          strokeWidth={1.7}
          className="shrink-0 text-[#288DCD]"
          aria-hidden="true"
        />

        <span>{stage.eyebrow}</span>
      </div>

      {/* =================================================
          STAGE NUMBER
      ================================================= */}

      <p className="mb-4 font-mono text-xs tracking-wide text-muted-foreground md:mb-5 md:text-sm">
        {stage.index} / {String(total).padStart(2, '0')}
      </p>

      {/* =================================================
          MAIN HEADING
      ================================================= */}

      <h2 className="max-w-xl text-balance font-serif text-[34px] leading-[1.02] tracking-[-0.035em] sm:text-[38px] md:text-5xl lg:text-[54px]">
        {stage.titleBefore}{' '}

        <span className="text-[#DC2626]">
          {stage.titleAccent}
        </span>

        {stage.titleAfter}
      </h2>

      {/* =================================================
          DESCRIPTION
      ================================================= */}

      <p className="mt-6 max-w-lg text-pretty text-[15px] leading-7 text-muted-foreground md:mt-7 md:text-base md:leading-7 lg:text-[17px]">
        {stage.description}
      </p>

      {/* =================================================
          OUTCOME
      ================================================= */}

      <div className="mt-7 flex items-center gap-3 text-sm font-medium text-foreground md:mt-8">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#288DCD] text-white">
          <Check
            size={14}
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </span>

        <span>{stage.outcome}</span>
      </div>
    </div>
  )
}

/* =========================================================
   JOURNEY IMAGE
   ========================================================= */

function JourneyImage({
  stage,
  active,
  priority = false,
  reducedMotion,
}: {
  stage: Stage
  active: boolean
  priority?: boolean
  reducedMotion: boolean
}) {
  return (
    <figure
      className={`
        absolute inset-0 overflow-hidden
        ${
          reducedMotion
            ? active
              ? 'opacity-100'
              : 'pointer-events-none opacity-0'
            : `
              transition-[opacity,transform]
              duration-1000
              ease-[cubic-bezier(0.22,1,0.36,1)]
              ${
                active
                  ? 'scale-100 opacity-100'
                  : 'pointer-events-none scale-[1.035] opacity-0'
              }
            `
        }
      `}
    >
      {/* =================================================
          IMAGE
      ================================================= */}

      {stage.image && <Image
        src={stage.image}
        alt={stage.caption}
        fill
        priority={priority}
        sizes="(max-width: 768px) 90vw, 45vw"
        className={`
          object-contain p-5 md:p-7
          ${
            reducedMotion
              ? ''
              : 'transition-transform duration-[1400ms] ease-out'
          }
          ${active ? 'scale-100' : 'scale-[1.04]'}
        `}
      />}

      {/* =================================================
          SUBTLE OVERLAY
      ================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/[0.08] via-transparent to-transparent"
      />

      {/* =================================================
          IMAGE FRAME
      ================================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 border border-black/[0.04]"
      />

      {/* =================================================
          CAPTION
      ================================================= */}

      <figcaption className="absolute inset-x-4 bottom-4 border-t border-foreground/10 pt-3 text-[9px] font-medium uppercase tracking-[0.12em] text-muted-foreground md:inset-x-6 md:bottom-5 md:text-[10px]">
        {stage.caption}
      </figcaption>
    </figure>
  )
}

/* =========================================================
   MAIN COMPONENT
   ========================================================= */

export default function RCMJourney({ content }: { content: Journey }) {
  const stages: Stage[] = content.stages.map((item, i) => ({ ...item, index: String(i + 1).padStart(2, '0') }))
  const sectionRef = useRef<HTMLElement | null>(null)

  const [active, setActive] = useState(0)

  const [previous, setPrevious] =
    useState<number | null>(null)

  const [reducedMotion, setReducedMotion] =
    useState(false)

  const lastIndexRef = useRef(0)

  /* =======================================================
     REDUCED MOTION SUPPORT
     ======================================================= */

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    const updateMotionPreference = () => {
      setReducedMotion(mediaQuery.matches)
    }

    updateMotionPreference()

    mediaQuery.addEventListener(
      'change',
      updateMotionPreference,
    )

    return () => {
      mediaQuery.removeEventListener(
        'change',
        updateMotionPreference,
      )
    }
  }, [])

  /* =======================================================
     SCROLL ENGINE
     ======================================================= */

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    let animationFrame = 0

    const updateJourney = () => {
      animationFrame = 0

      const rect =
        section.getBoundingClientRect()

      const scrollableDistance =
        section.offsetHeight -
        window.innerHeight

      if (scrollableDistance <= 0) {
        return
      }

      /*
       * Calculate how far the user has travelled
       * through the entire journey section.
       */

      const travelled = Math.min(
        Math.max(-rect.top, 0),
        scrollableDistance,
      )

      const progress =
        travelled / scrollableDistance

      /*
       * Convert scroll progress to one
       * of the five stages.
       */

      const rawIndex =
        progress * stages.length

      const index = Math.min(
        stages.length - 1,
        Math.floor(rawIndex),
      )

      /*
       * Only update React when the stage
       * actually changes.
       */

      if (
        index !==
        lastIndexRef.current
      ) {
        const previousIndex =
          lastIndexRef.current

        lastIndexRef.current =
          index

        setPrevious(
          previousIndex,
        )

        setActive(index)
      }
    }

    const onScroll = () => {
      if (!animationFrame) {
        animationFrame =
          window.requestAnimationFrame(
            updateJourney,
          )
      }
    }

    updateJourney()

    window.addEventListener(
      'scroll',
      onScroll,
      {
        passive: true,
      },
    )

    window.addEventListener(
      'resize',
      onScroll,
    )

    return () => {
      window.removeEventListener(
        'scroll',
        onScroll,
      )

      window.removeEventListener(
        'resize',
        onScroll,
      )

      if (animationFrame) {
        window.cancelAnimationFrame(
          animationFrame,
        )
      }
    }
  }, [stages.length])

  /* =======================================================
     REMOVE PREVIOUS STAGE AFTER TRANSITION
     ======================================================= */

  useEffect(() => {
    if (previous === null) {
      return
    }

    const timeout =
      window.setTimeout(
        () => {
          setPrevious(null)
        },
        reducedMotion
          ? 0
          : 1000,
      )

    return () => {
      window.clearTimeout(timeout)
    }
  }, [
    active,
    previous,
    reducedMotion,
  ])

  const stage = stages[Math.min(active, stages.length - 1)]

  const previousStage =
    previous === null
      ? null
      : stages[previous]

  /* =======================================================
     RENDER
     ======================================================= */

  return (
    <main
      className="bg-background text-foreground"
    >
      {/* =================================================
          JOURNEY SCROLL AREA

          5 × viewport height gives each stage
          enough space for a natural scroll transition.
      ================================================= */}

      <section
        ref={sectionRef}
        className="relative"
        style={{
          minHeight:
            `${stages.length * 100}vh`,
        }}
      >
        {/* =================================================
            STICKY VIEWPORT
        ================================================= */}

        <div className="sticky top-0 h-screen overflow-hidden">
          {/* =================================================
              BACKGROUND
          ================================================= */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            {/* Very subtle grid */}
            <div
              className="absolute inset-0 opacity-[0.28]"
              style={{
                backgroundImage: `
                  linear-gradient(
                    to right,
                    hsl(var(--border) / 0.25) 1px,
                    transparent 1px
                  ),
                  linear-gradient(
                    to bottom,
                    hsl(var(--border) / 0.25) 1px,
                    transparent 1px
                  )
                `,
                backgroundSize:
                  '80px 80px',
              }}
            />

            {/* Soft center glow */}
            <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#288DCD]/[0.025] blur-3xl" />
          </div>

          {/* =================================================
              HEADER
          ================================================= */}

          <header className="absolute inset-x-0 top-0 z-30 mx-auto flex max-w-7xl items-center justify-between border-b border-border/70 px-6 py-5 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground md:px-10 md:text-xs">
            <span>{content.label}</span>

            <span className="hidden md:block">
              {content.tagline}
            </span>
          </header>

          {/* =================================================
              MAIN CONTENT
          ================================================= */}

          <div className="relative z-10 mx-auto grid h-full max-w-7xl grid-cols-1 items-center gap-7 px-6 pb-20 pt-24 md:grid-cols-[0.85fr_1fr] md:gap-16 md:px-10 md:pb-16 md:pt-20 lg:gap-20">
            {/* =================================================
                LEFT — JOURNEY STORY
            ================================================= */}

            <div className="relative min-h-[300px] md:min-h-[370px]">
              {/* Previous copy */}
              {previousStage && (
                <JourneyCopy
                  total={stages.length}
                  key={`copy-old-${previousStage.index}`}
                  stage={previousStage}
                  active={false}
                  reducedMotion={
                    reducedMotion
                  }
                />
              )}

              {/* Current copy */}
              <JourneyCopy
                  total={stages.length}
                key={`copy-new-${stage.index}`}
                stage={stage}
                active
                reducedMotion={
                  reducedMotion
                }
              />
            </div>

            {/* =================================================
                RIGHT — VISUAL
            ================================================= */}

            <div className="relative mx-auto aspect-[5/4] w-full max-w-[560px] overflow-hidden border border-border/70 bg-muted/20 shadow-sm md:aspect-[5/4]">
              {/* Previous image */}
              {previousStage && (
                <JourneyImage
                  key={`image-old-${previousStage.index}`}
                  stage={
                    previousStage
                  }
                  active={false}
                  reducedMotion={
                    reducedMotion
                  }
                />
              )}

              {/* Current image */}
              <JourneyImage
                key={`image-new-${stage.index}`}
                stage={stage}
                active
                priority={
                  active === 0
                }
                reducedMotion={
                  reducedMotion
                }
              />
            </div>
          </div>

          {/* =================================================
              BOTTOM — MINIMAL NAVIGATION
          ================================================= */}

          <div className="absolute inset-x-6 bottom-6 z-30 flex items-center justify-between md:inset-x-10">
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground md:text-xs">
              Scroll to explore
            </span>

            {/* Minimal stage indicators */}
            <div
              className="flex items-center gap-2"
              aria-label="Journey stages"
            >
              {stages.map(
                (item, index) => (
                  <span
                    key={item.index}
                    aria-hidden="true"
                    className={`
                      h-1
                      transition-all
                      duration-700
                      ${
                        index ===
                        active
                          ? 'w-10 bg-[#288DCD]'
                          : 'w-2 bg-border'
                      }
                    `}
                  />
                ),
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}