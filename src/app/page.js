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
        <section className="aux-cinema-home" aria-label="Aux points">
          <div className="aux-cinema-home__grain" aria-hidden="true" />
          <span className="aux-cinema-home__corner aux-cinema-home__corner--tl" aria-hidden="true" />
          <span className="aux-cinema-home__corner aux-cinema-home__corner--tr" aria-hidden="true" />
          <span className="aux-cinema-home__corner aux-cinema-home__corner--bl" aria-hidden="true" />
          <span className="aux-cinema-home__corner aux-cinema-home__corner--br" aria-hidden="true" />

          <div className="aux-cinema-home__stage">
            <span className="aux-cinema-home__beam" aria-hidden="true" />
            <img
              src="/AUXPOINTS-transparent.png"
              alt="Logo aux points"
              className="aux-cinema-home__logo"
            />
          </div>

          <div className="aux-cinema-home__credits">
            <span className="aux-cinema-home__credit-mark" aria-hidden="true">✳︎</span>
            <p>
              aux points est un collectif multidisciplinaire situé dans les Basses-Laurentides,<br className="hidden md:block" />
              voué à l’exploration ainsi qu’à la rencontre artistique et culturelle.
            </p>
          </div>
        </section>
      )}
    </>
  );
}

