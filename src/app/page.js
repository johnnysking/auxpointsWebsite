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
        <section className="flex h-[calc(100vh-8rem)] flex-col items-center justify-center text-center p-8 text-lg sm:text-xl md:text-2xl leading-relaxed text-white overflow-hidden">
          <img
            src="/AUXPOINTS.png"
            alt="Logo aux points"
            className="mb-8 w-48 sm:w-56 md:w-64 mx-auto block"
          />

          <p>
            aux points est un collectif multidisciplinaire situé dans les Basses-Laurentides,<br />
            voué à l’exploration ainsi qu’à la rencontre artistique et culturelle.
          </p>
        </section>
      )}
    </>
  );
}

