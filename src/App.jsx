
import { useState } from "react";

import Welcome from "./components/Welcome/Welcome";
import Envelope from "./components/Envelope/Envelope";
import Letter from "./components/Letter/Letter";
import HeartAnimation from "./components/HeartAnimation/HeartAnimation";
import FinalMessage from "./components/FinalMessage/FinalMessage";
import FloatingHearts from "./components/FloatingHearts/FloatingHearts";

function App() {
  const [step, setStep] = useState("welcome");

  return (
    <main className="app">
      <FloatingHearts />

      <div className="app-content">
        {step === "welcome" && (
          <Welcome onStart={() => setStep("envelope")} />
        )}

        {step === "envelope" && (
          <Envelope onOpen={() => setStep("letter")} />
        )}

        {step === "letter" && (
          <Letter onContinue={() => setStep("heart")} />
        )}

        {step === "heart" && (
          <HeartAnimation onComplete={() => setStep("final")} />
        )}

        {step === "final" && (
          <FinalMessage onRestart={() => setStep("welcome")} />
        )}
      </div>
    </main>
  );
}

export default App;
