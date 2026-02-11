/* eslint-disable react-hooks/purity */
import { useState, type JSX, useMemo } from "react";
import { motion } from "framer-motion";

/* ---------- Types ---------- */
interface SuccessPageProps {
  name: string;
}

/* ---------- Constants ---------- */
const NO_LABELS = [
  "No 😅",
  "Are you sure? 🤨",
  "Think again 😏",
  "Ok you win 🥺",
  "ULTRAAA YEEES 💖💖💖",
] as const;

/* ---------- Main Component ---------- */
export default function ValentinePage(): JSX.Element {
  const [accepted, setAccepted] = useState<boolean>(false);
  const [noCount, setNoCount] = useState<number>(0);
  const name = "Nana 💖";

  const noText =
    NO_LABELS[Math.min(noCount, NO_LABELS.length - 1)];

  if (accepted) {
    return <SuccessPage name={name} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-100 overflow-hidden relative">
      <FloatingHearts />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-md z-10"
      >
        <h1 className="text-3xl font-bold text-pink-600 mb-4">
          {name}, would you like to be my Valentine? 💖
        </h1>

        <div className="flex justify-center gap-6 mt-6">
          {/* YES BUTTON – siempre visible */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setAccepted(true)}
            className="px-6 py-3 bg-pink-500 text-white rounded-xl font-semibold shadow cursor-pointer"
          >
            Yes 💘
          </motion.button>

          {/* NO BUTTON – cambia con los clicks */}
          <motion.button
            onClick={() => {
              if (noCount >= 4) {
                setAccepted(true);
              } else {
                setNoCount((c) => c + 1);
              }
            }}
            animate={{ x: [0, -20, 20, -15, 15, 0] }}
            transition={{ duration: 0.4 }}
            className="px-6 py-3 bg-gray-300 text-gray-700 rounded-xl font-semibold cursor-pointer"
          >
            {noText} 💖
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- Success Page ---------- */
function SuccessPage({ name }: SuccessPageProps): JSX.Element {

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 to-red-200 relative overflow-hidden">
      <FloatingHearts />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-2xl p-10 text-center max-w-md z-10"
      >
        <motion.h1
          initial={{ scale: 0.8 }}
          animate={{ scale: [0.8, 1.1, 1] }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-pink-600 mb-4"
        >
          Yeeeei!! 💕🥰
        </motion.h1>

        <p className="text-gray-700 text-lg mb-6">
          {name}, you just made me the happiest person ever 💖
        </p>

        <img
          src="https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif"
          alt="cute gif"
          className="mx-auto rounded-xl"
        />
      </motion.div>
    </div>
  );
}

/* ---------- Floating Hearts ---------- */
interface HeartConfig {
  left: string;
  duration: number;
  delay: number;
}

export function FloatingHearts(): JSX.Element {
  const hearts = useMemo<HeartConfig[]>(() => {
    return Array.from({ length: 14 }).map(() => ({
      left: `${Math.random() * 100}%`,
      duration: 6 + Math.random() * 4,
      delay: Math.random() * 5,
    }));
  }, []);

  return (
    <>
      {hearts.map((heart, i) => (
        <motion.div
          key={i}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{ y: "-10vh", opacity: 1 }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
          }}
          className="absolute bottom-0 text-pink-400 text-2xl"
          style={{ left: heart.left }}
        >
          💖
        </motion.div>
      ))}
    </>
  );
}
