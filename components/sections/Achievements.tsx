"use client";

import Image from "next/image";
import { useState } from "react";

const achievements = [
  {
    date: "28–29 March 2025",
    title: "C Battle Ground",
    subtitle: "Coding Competition",
    organization: "KLE RLS BCA College, Belagavi",
    result: "1st Place",
    images: [
  "/images/Achievements/c-battle-ground-1.jpg",
  "/images/Achievements/c-battle-ground-2.jpg",
  "/images/Achievements/c-battle-ground-3.jpg",
],
  },
  {
    date: "21 February 2026",
    title: "Eminence 5.0",
    subtitle: "Coding Competition",
    organization: "Eminence 5.0",
    result: "1st Place",
    images: [
  "/images/Achievements/eminence-1.jpeg",
  "/images/Achievements/eminence-2.jpeg",
  "/images/Achievements/eminence-3.jpeg",
],
  },
  {
    date: "25 February 2026",
    title: "Enhance 2K26",
    subtitle: "Tech Titans — Coding",
    organization: "Enhance 2K26",
    result: "2nd Place",
    images: [
  "/images/Achievements/enhance-1.jpeg",
  "/images/Achievements/enhance-2.jpeg",
],
  },
  {
    date: "7 March 2026",
    title: "TechFusion 2026",
    subtitle: "Hackathon",
    organization: "Sudur CodeX",
    result: "1st Place",
    images: [
  "/images/Achievements/techfusion-certificate.jpeg",
],
  },
  {
    date: "27–28 March 2026",
    title: "Technova 2026",
    subtitle: "Binary Burst — Coding & DSA",
    organization: "KLE RLS BCA College, Belagavi",
    result: "1st Place",
    images: [
  "/images/Achievements/technova-1.jpeg",
  "/images/Achievements/technova-2.jpeg",
  "/images/Achievements/technova-3.jpeg",
],
  },
  {
    date: "4 April 2026",
    title: "PROTECHNOSIA 3.0",
    subtitle: "Code Clash",
    organization: "KLE Society's SSM S BCA College, Athani",
    result: "1st Place",
    images: [
  "/images/Achievements/protechnosia-1.jpeg",
  "/images/Achievements/protechnosia-2.jpeg",
  "/images/Achievements/protechnosia-3.jpeg",
],
  },
  {
    date: "8 April 2026",
    title: "NEXORA 1.0",
    subtitle: "Bit Byte",
    organization: "KLE BCA College, Ankali",
    result: "1st Place",
    images: [
  "/images/Achievements/nexora-1.jpeg",
  "/images/Achievements/nexora-2.jpeg",
  "/images/Achievements/nexora-3.jpeg",
],
  },
  {
    date: "11 April 2026",
    title: "PARADOX 2K26",
    subtitle: "Codage",
    organization: "KLE's BK College of BCA, Chikodi",
    result: "1st Place",
    images: [
  "/images/Achievements/paradox-1.jpeg",
  "/images/Achievements/paradox-2.jpeg",
  "/images/Achievements/paradox-3.jpeg",
],
  },
];

function AchievementImage({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [current, setCurrent] = useState(0);

  const hasMultipleImages = images.length > 1;

  const previousImage = () => {
    setCurrent((value) =>
      value === 0 ? images.length - 1 : value - 1
    );
  };

  const nextImage = () => {
    setCurrent((value) =>
      value === images.length - 1 ? 0 : value + 1
    );
  };

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border bg-muted shadow-sm transition-all duration-500 group-hover:shadow-xl">
      <Image
        src={images[current]}
        alt={`${title} achievement photo ${current + 1}`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />

      {hasMultipleImages && (
        <>
          {/* Previous */}
          <button
            type="button"
            onClick={previousImage}
            aria-label={`Previous ${title} photo`}
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border bg-background/90 text-lg shadow-md transition hover:scale-105"
          >
            ←
          </button>

          {/* Next */}
          <button
            type="button"
            onClick={nextImage}
            aria-label={`Next ${title} photo`}
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border bg-background/90 text-lg shadow-md transition hover:scale-105"
          >
            →
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full border bg-background/90 px-3 py-2 shadow-md">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Show ${title} photo ${index + 1}`}
                aria-current={index === current ? "true" : undefined}
                className="flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  className={`h-1.5 rounded-full transition-all ${
                    index === current
                      ? "w-5 bg-foreground"
                      : "w-1.5 bg-muted-foreground/40"
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="border-t py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
            ACHIEVEMENTS
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Building through competition.
          </h2>

          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            From coding competitions to hackathons, each challenge has given
            me an opportunity to test my problem-solving skills, compete under
            pressure, and keep improving as a developer.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-20">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-border md:block" />

          <div className="space-y-14 md:space-y-20">
            {achievements.map((achievement, index) => {
              const isRight = index % 2 === 1;

              return (
                <article
                  key={achievement.title}
                  className="group relative grid items-center gap-8 md:grid-cols-2 md:gap-0"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 top-1/2 z-20 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-foreground md:block" />

                  {/* Information */}
                  <div
                    className={`transition-transform duration-500 md:px-10 ${
                      isRight
                        ? "md:col-start-2 md:row-start-1 md:translate-x-2 md:group-hover:translate-x-0"
                        : "md:col-start-1 md:row-start-1 md:-translate-x-2 md:text-right md:group-hover:translate-x-0"
                    }`}
                  >
                    <p className="text-sm font-medium text-muted-foreground">
                      {achievement.date}
                    </p>

                    <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                      {achievement.title}
                    </h3>

                    <p className="mt-2 font-medium">
                      {achievement.subtitle}
                    </p>

                    <p className="mt-2 text-sm text-muted-foreground">
                      {achievement.organization}
                    </p>

                    <span className="mt-5 inline-flex rounded-full border px-4 py-2 text-sm font-medium">
                      🏆 {achievement.result}
                    </span>
                  </div>

                  {/* Image */}
                  <div
                    className={`mt-8 md:mt-0 md:px-10 ${
                      isRight
                        ? "md:col-start-1 md:row-start-1"
                        : "md:col-start-2 md:row-start-1"
                    }`}
                  >
                    <div className="transition-transform duration-500 md:scale-[0.97] md:group-hover:scale-100">
                      <AchievementImage
                        images={achievement.images}
                        title={achievement.title}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
