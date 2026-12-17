import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Background from "./Background";

const quotes = [
  {
    text: "The sea keeps its secrets.",
    source: "ARCHIVE FRAGMENT // 001",
  },
  {
    text: "Somewhere beneath the surface, something is listening.",
    source: "ARCHIVE FRAGMENT // 002",
  },
  {
    text: "Not every signal is meant to be answered.",
    source: "ARCHIVE FRAGMENT // 003",
  },
  {
    text: "The deeper you look, the less familiar the ocean becomes.",
    source: "ARCHIVE FRAGMENT // 004",
  },
  {
    text: "Silence is also a message.",
    source: "ARCHIVE FRAGMENT // 005",
  },
];

export default function QuoteScreen({ onContinue }) {
  const [quote] = useState(
    () => quotes[Math.floor(Math.random() * quotes.length)]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      onContinue();
    }, 5500);

    return () => clearTimeout(timer);
  }, [onContinue]);

  return (
    <Background className="quote-background">
      <motion.main
        className="quote-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="quote-topline">
          BLUE WHALE // ARCHIVE TRANSMISSION
        </div>

        <div className="quote-content">
          <motion.div
            className="quote-text-wrapper"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            <div className="quote-source">
              {quote.source}
            </div>

            <h1>“{quote.text}”</h1>
          </motion.div>
        </div>

        <div className="quote-counter">
          INCOMING TRANSMISSION...
        </div>
      </motion.main>
    </Background>
  );
}
