
import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./FinalMessage.css";

function FinalMessage({ onRestart }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline();

      timeline
        .fromTo(
          ".final-heart",
          { scale: 0, rotation: -30, opacity: 0 },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 1.2,
            ease: "elastic.out(1, 0.5)",
          }
        )
        .fromTo(
          ".final-title",
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.4"
        )
        .fromTo(
          ".final-message",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          "-=0.3"
        )
        .fromTo(
          ".final-signature",
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.3"
        )
        .fromTo(
          ".restart-button",
          { opacity: 0 },
          { opacity: 1, duration: 0.6 }
        );

      gsap.to(".final-heart", {
        scale: 1.12,
        duration: 1.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".floating-heart", {
        y: -35,
        opacity: 0,
        duration: 3,
        repeat: -1,
        stagger: 0.4,
        ease: "none",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="final-section" ref={sectionRef}>
      <div className="final-glow"></div>

      <div className="floating-hearts" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, index) => (
          <span
            className="floating-heart"
            key={index}
            style={{
              left: `${8 + ((index * 37) % 85)}%`,
              top: `${15 + ((index * 23) % 70)}%`,
              animationDelay: `${index * 0.3}s`,
            }}
          >
            ♥
          </span>
        ))}
      </div>

      <div className="final-content" dir="rtl">
        <div className="final-heart">♥</div>

        <p className="final-eyebrow">A LITTLE SURPRISE FOR YOU</p>

        <h1 className="final-title">
          هلیای من...
        </h1>

        <p className="final-message">
          این فقط چند خط نوشته و چندتا تصویر بود؛
          <br />
          اما احساسی که پشت تک‌تک‌شون بود،
          <br />
          خیلی بزرگ‌تر از چیزیه که بشه با کلمات گفت.
          <br />
          <br />
          امیدوارم هر وقت این صفحه رو دیدی،
          یادت بیاد که چقدر بودنت قشنگه.
        </p>

        <div className="final-divider">
          <span>✦</span>
        </div>

        <h2 className="final-love">
          I LOVE YOU
          <span> HELIYA </span>
        </h2>

        <div className="final-signature">
          <p>با تمام قلبم،</p>
          <h3>سهیل <span>♥</span></h3>
        </div>

        {onRestart && (
          <button className="restart-button" onClick={onRestart}>
            دوباره از اول ببین
            <span> ↻</span>
          </button>
        )}
      </div>

      <p className="final-footer">MADE WITH LOVE · FOR HELIYA</p>
    </section>
  );
}

export default FinalMessage;
