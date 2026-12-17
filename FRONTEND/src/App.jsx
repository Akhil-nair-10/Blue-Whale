import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Background from "./components/Background";
import IntroScreen from "./components/IntroScreen";
import QuoteScreen from "./components/QuoteScreen";
import ChatWindow from "./components/ChatWindow";
import "./App.css";

export default function App() {
  const [screen, setScreen] = useState("intro");
  const audioRef = useRef(null);

  function openQuotes() {
    setScreen("quotes");

    const audio = audioRef.current;

    if (audio) {
      audio.currentTime = 0;
      audio.play().catch((error) => {
        console.warn("Audio playback was blocked:", error);
      });
    }
  }

  function openTerminal() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    setScreen("terminal");
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/bluewhale-sound.mp3"
        preload="auto"
      />

      <AnimatePresence mode="wait">
        {screen === "intro" && (
          <motion.div
            key="intro"
            className="page"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <IntroScreen onEnter={openQuotes} />
          </motion.div>
        )}

        {screen === "quotes" && (
          <motion.div
            key="quotes"
            className="page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4 }}
          >
            <QuoteScreen onContinue={openTerminal} />
          </motion.div>
        )}

        {screen === "terminal" && (
          <motion.div
            key="terminal"
            className="page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            <Background>
              <div className="app-shell">
                <main className="dashboard terminal-dashboard">
                  <div className="warning-line">
                    PRIVATE COMMUNICATION SYSTEM // ARCHIVE 2015
                  </div>

                  <div className="dashboard-panel terminal-panel">
                    <div className="panel-heading">
                      <div>
                        <h1>Communication Terminal</h1>
                        <p>SESSION: UNKNOWN_07</p>
                      </div>

                      <div className="session-label">
                        <span className="online-dot" />
                        CURATOR ACTIVE
                      </div>
                    </div>

                    <div className="terminal-content">
                      <ChatWindow />
                    </div>
                  </div>
                </main>
              </div>
            </Background>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
