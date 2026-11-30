
import "./Welcome.css";

function Welcome({ onStart }) {
  return (
    <section className="welcome">
      <div className="welcome-glow"></div>

      <div className="welcome-content">

        <div className="welcome-heart">
          <span>♥</span>
        </div>

        <p className="welcome-subtitle">
          A LITTLE SOMETHING FOR YOU
        </p>

        <h1 className="welcome-title">
          The Heart
          <br />
          <span>Archive</span>
        </h1>

        <p className="welcome-description">
          Some feelings deserve their own place.
        </p>

        <button
          className="welcome-button"
          onClick={onStart}
        >
          <span>Open your heart</span>
          <span className="button-arrow">→</span>
        </button>

        <p className="welcome-footer">
          MADE WITH LOVE, JUST FOR YOU
        </p>

      </div>
    </section>
  );
}

export default Welcome;
