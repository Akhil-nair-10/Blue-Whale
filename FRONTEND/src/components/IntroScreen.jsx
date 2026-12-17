import { motion } from "framer-motion";
import Background from "./Background";

export default function IntroScreen({ onEnter }) {
  return (
    <Background>
      <motion.main
        className="intro-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4 }}
      >
        <div className="intro-topline">
          PRIVATE NETWORK // ARCHIVE 2015
        </div>

        <motion.div
          className="intro-whale"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2 }}
        >
          <img src="/B-whale.jpg" alt="Blue whale" />
        </motion.div>

        <motion.div
          className="intro-title"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <h1>BLUE WHALE</h1>
          <p>THE SEA KEEPS ITS SECRETS.</p>
        </motion.div>

        <motion.button
          className="enter-button"
          onClick={onEnter}
          whileHover={{ backgroundColor: "#314e5c" }}
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          ENTER SYSTEM
        </motion.button>
      </motion.main>
    </Background>
  );
}
