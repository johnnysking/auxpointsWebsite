"use client";
import { useAnimation } from "./components/AnimationContext";
import TextIntro from "./components/TextIntro";

export default function Home() {
  const { hasPlayed, setHasPlayed } = useAnimation();

  const lines = [
    "aux points",
    "est un collectif multidisciplinaire",
    "situé dans les Basses-Laurentides,",
    "voué à l'exploration",
    "ainsi qu'à la rencontre artistique et culturelle."
  ];

  return (
    <>
      {!hasPlayed && (
        <TextIntro
          lines={lines}
          onFinish={() => setHasPlayed(true)}
        />
      )}

      {hasPlayed && (
        <section className="page-section flex flex-col items-center justify-center text-center">
          <img
            src="/AUXPOINTS.png"
            alt="Logo aux points"
            className="mb-6 block w-40 sm:mb-8 sm:w-56 md:w-64"
          />

          <p className="max-w-3xl text-base leading-relaxed sm:text-lg md:text-xl">
            aux points est un collectif multidisciplinaire situé dans les Basses-Laurentides,
            <br className="hidden sm:block" /> voué à l’exploration ainsi qu’à la rencontre artistique et culturelle.
          </p>
        </section>
      )}
    </>
  );
}

