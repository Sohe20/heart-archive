
import { useEffect, useState } from "react";
import gsap from "gsap";
import "./Letter.css";

const message = `شاید هزاران نامه هم کافی نبود تا بهت بگم چقدر برام عزیزی.

تو از اون اتفاق‌های قشنگی هستی که آدم هیچ‌وقت برای داشتنشون دلیل نمی‌خواد؛ فقط هر روز خدا رو بابت بودنشون شکر می‌کنه.

با تو حتی معمولی‌ترین لحظه‌ها هم رنگ قشنگ‌تری دارن. گاهی فقط فکر کردن بهت کافیه تا یه روز شلوغ و خسته‌کننده، تبدیل به یه روز دوست‌داشتنی بشه.

من از دنیا چیز زیادی نمی‌خوام؛ فقط دلم می‌خواد توی تمام خاطرات قشنگ آینده‌م، یه گوشه‌ش همیشه اسم تو باشه.

و اگه قرار باشه هزار بار دیگه انتخاب کنم، باز هم دلم می‌خواد داستانم به تو برسه...`;

function Letter({ onContinue }) {
  const [text, setText] = useState("");
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let index = 0;

    const timer = setInterval(() => {
      index++;

      setText(message.slice(0, index));

      if (index >= message.length) {
        clearInterval(timer);
        setIsFinished(true);
      }
    }, 40);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".letter-paper",
        {
          opacity: 0,
          y: 35,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="letter-section">

      <div className="letter-glow"></div>

      <article className="letter-paper" dir="rtl">

        <div className="letter-decoration">
          <span>♥</span>
        </div>

        <p className="letter-date">
          نامه‌ای از قلب من
        </p>

        <h1 className="letter-title">
          هلیای من ...
        </h1>

        <div className="letter-divider">
          <span>✦</span>
        </div>

        <p className="letter-intro">
          اگر قرار بود احساسم رو بنویسم...
        </p>

        <p className="letter-content">
          {text}
          {!isFinished && (
            <span className="typing-cursor">|</span>
          )}
        </p>

        {isFinished && (
          <div className="letter-signature">

            <p>با تمام قلبم،</p>

            <h2>
              سهیل <span>♥</span>
            </h2>

            <div className="letter-final-quote">
              And if I had to choose again,
              I'd still choose you.
            </div>

          </div>
        )}

      </article>

      {isFinished && (
        <button
          className="letter-next-button"
          onClick={onContinue}
        >
          ادامه داستان ما
          <span>←</span>
        </button>
      )}

      <p className="letter-footer">
        WRITTEN WITH LOVE · JUST FOR YOU
      </p>

    </section>
  );
}

export default Letter;
