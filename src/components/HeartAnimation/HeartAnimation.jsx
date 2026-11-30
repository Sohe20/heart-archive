
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import "./HeartAnimation.css";

function createParticles() {
  const particles = [];
  const count = 180;

  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;

    // Heart mathematical formula
    const x = 16 * Math.pow(Math.sin(t), 3);

    const y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);

    // Fill the heart from center to its outline
    const radius = Math.sqrt(0.08 + (i % 17) / 17 * 0.92);

    const finalX = 200 + x * 7 * radius;
    const finalY = 175 - y * 7 * radius;

    // Deterministic scattered starting positions
    const startX = 20 + ((i * 73) % 360);
    const startY = 20 + ((i * 137) % 320);

    particles.push({
      id: i,
      startX,
      startY,
      finalX,
      finalY,
      size: 1.5 + (i % 4) * 0.7,
      delay: (i % 20) * 0.025,
    });
  }

  return particles;
}

function HeartAnimation({ onComplete }) {
  const sectionRef = useRef(null);
  const heartRef = useRef(null);
  const messageRef = useRef(null);

  const [isFinished, setIsFinished] = useState(false);

  const particles = useMemo(() => createParticles(), []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setIsFinished(true),
      });

      // Fade in the background
      tl.fromTo(
        sectionRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 }
      );

      // Form the heart using particles
      tl.fromTo(
        ".heart-particle",
        {
          attr: {
            cx: (index, target) => target.dataset.startX,
            cy: (index, target) => target.dataset.startY,
          },
          opacity: 0,
          scale: 0.2,
        },
        {
          attr: {
            cx: (index, target) => target.dataset.finalX,
            cy: (index, target) => target.dataset.finalY,
          },
          opacity: 1,
          scale: 1,
          duration: 2.8,
          stagger: {
            each: 0.012,
            from: "random",
          },
          ease: "power3.inOut",
        }
      );

      // Heart glow
      tl.to(
        heartRef.current,
        {
          filter: "drop-shadow(0 0 22px rgba(255, 40, 100, 0.8))",
          duration: 0.8,
        },
        "-=0.5"
      );

      // Heart starts beating
      tl.to(
        heartRef.current,
        {
          scale: 1.07,
          duration: 0.55,
          repeat: 3,
          yoyo: true,
          ease: "sine.inOut",
        }
      );

      // Show the final message
      tl.fromTo(
        messageRef.current,
        {
          opacity: 0,
          y: 25,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="heart-section"
      ref={sectionRef}
    >
      <div className="heart-background-glow"></div>

      <div className="heart-container">

        <svg
          ref={heartRef}
          className="particle-heart"
          viewBox="0 0 400 360"
          role="img"
          aria-label="A heart formed by glowing particles"
        >
          <defs>
            <radialGradient id="heartGradient">
              <stop offset="0%" stopColor="#ffb1c8" />
              <stop offset="55%" stopColor="#ff477b" />
              <stop offset="100%" stopColor="#a51240" />
            </radialGradient>
          </defs>

          {particles.map((particle) => (
            <circle
              key={particle.id}
              className="heart-particle"
              data-start-x={particle.startX}
              data-start-y={particle.startY}
              data-final-x={particle.finalX}
              data-final-y={particle.finalY}
              cx={particle.startX}
              cy={particle.startY}
              r={particle.size}
              fill="url(#heartGradient)"
              style={{
                transformBox: "fill-box",
                transformOrigin: "center",
              }}
            />
          ))}
        </svg>

        <div
          className="heart-message"
          ref={messageRef}
        >
          <p className="heart-subtitle">
            A LITTLE REMINDER
          </p>

          <h1>
            YOU ARE MY
            <br />
            <span>FAVORITE PERSON</span>
          </h1>

          <p className="heart-description">
            And my heart will always find its way to you.
          </p>
        </div>

      </div>

      {isFinished && (
        <button
          className="heart-continue"
          onClick={onComplete}
        >
          One last thing...
          <span>→</span>
        </button>
      )}

    </section>
  );
}

export default HeartAnimation;
