
import { useRef, useState, useLayoutEffect } from "react";
import gsap from "gsap";
import "./Envelope.css";

function Envelope({ onOpen }) {
  const envelopeRef = useRef(null);
  const flapRef = useRef(null);
  const letterRef = useRef(null);
  const sealRef = useRef(null);
  const hintRef = useRef(null);

  const [isOpened, setIsOpened] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleOpen = () => {
    if (isAnimating || isOpened) return;

    setIsAnimating(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setIsOpened(true);
        setIsAnimating(false);
      },
    });

    tl.to(sealRef.current, {
      scale: 0,
      opacity: 0,
      rotation: 30,
      duration: 0.4,
      ease: "back.in(2)",
    })
    .to(flapRef.current, {
      rotateX: 180,
      duration: 0.9,
      ease: "power2.inOut",
    })
    .to(letterRef.current, {
      y: -115,
      scale: 1.05,
      duration: 1.1,
      ease: "power2.out",
    }, "-=0.25")
    .to(envelopeRef.current, {
      scale: 0.95,
      duration: 0.3,
      ease: "power1.out",
    }, "-=0.3")
    .to(hintRef.current, {
      opacity: 0,
      duration: 0.3,
    }, "<");
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(envelopeRef.current, {
        opacity: 0,
        y: 35,
        scale: 0.9,
        duration: 1,
        ease: "power3.out",
      });

      gsap.to(sealRef.current, {
        scale: 1.08,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="envelope-section">

      <div className="envelope-heading">
        <p>A MESSAGE FROM MY HEART</p>
        <h2>Something for you...</h2>
      </div>

      <button
        ref={envelopeRef}
        className="envelope-wrapper"
        onClick={handleOpen}
        disabled={isAnimating || isOpened}
        aria-label="Open your letter"
      >
        <div className="envelope">

          <div className="envelope-letter" ref={letterRef}>
            <div className="letter-preview">
              <span>To my favorite person</span>
              <span className="letter-heart">♥</span>
            </div>
          </div>

          <div className="envelope-back"></div>

          <div className="envelope-front">
            <div className="envelope-left"></div>
            <div className="envelope-right"></div>
            <div className="envelope-bottom"></div>
          </div>

          <div className="envelope-flap" ref={flapRef}></div>

          <div className="envelope-seal" ref={sealRef}>
            ♥
          </div>

        </div>
      </button>

      <p className="envelope-hint" ref={hintRef}>
        {isAnimating
          ? "A little surprise is waiting..."
          : "TAP TO OPEN YOUR LETTER"}
      </p>

      {isOpened && (
        <button
          className="letter-continue"
          onClick={onOpen}
        >
          Read my letter
          <span>→</span>
        </button>
      )}

    </section>
  );
}

export default Envelope;
