import { useState } from "react";

const messages = [
  "🌸 You deserve all the happiness in the world.",
  "💖 Thank you for being part of my life.",
  "✨ Never forget how amazing you are.",
  "🎀 You make every day brighter.",
  "🌙 Keep shining beautiful soul.",
  "💖 Life is better with you in it.",
  "🌸 Thank you for every memory.",
  "✨ Keep smiling always.",
];

export default function Surprise() {

  const [message, setMessage] = useState("");
  const [giftOpen, setGiftOpen] = useState(false);

  const openJar = () => {
    const random =
      messages[Math.floor(Math.random() * messages.length)];

    setMessage(random);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#12081f] to-[#0f0c29] text-white flex flex-col items-center justify-center p-6">

      <h1 className="text-5xl font-bold text-pink-300 mb-10">
        Surprise Room 🎁
      </h1>

      {/* Memory Jar */}

      <button
        onClick={openJar}
        className="bg-purple-500 hover:bg-purple-400 px-8 py-4 rounded-full mb-6"
      >
        🫙 Open Memory Jar
      </button>

      {message && (
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl max-w-lg text-center mb-10">
          {message}
        </div>
      )}

      {/* Gift Box */}

      {!giftOpen ? (
        <button
          onClick={() => setGiftOpen(true)}
          className="text-8xl hover:scale-110 transition duration-300"
        >
          🎁
        </button>
      ) : (
        <div className="text-center max-w-3xl">

          <div className="text-8xl mb-6">
            🎉🎂💖✨
          </div>

          <h2 className="text-5xl text-pink-300 mb-6">
            Happy Birthday Unnu
          </h2>

          <p className="text-xl leading-9 text-gray-200">

            May your day be filled with
            love,
            laughter,
            happiness,
            success,
            cake,
            surprises,
            and beautiful memories.

            <br /><br />

            Thank you for being such a wonderful part of my life.

            <br /><br />

            Keep smiling.
            Keep shining.
            Keep being yourself.

            <br /><br />

            The world is lucky to have you. 💖

          </p>

        </div>
      )}

      <div className="mt-20 text-center">

        <div className="text-6xl mb-4">
          🌙 ☁️ 💖
        </div>

        <h2 className="text-4xl text-pink-300 mb-4">
          I Hope You Like This...
        </h2>

        <p className="max-w-2xl text-gray-300 leading-8">
          This little universe was created with memories,
          laughter,
          appreciation,
          friendship,
          and lots of love.

          <br /><br />

          Happy Birthday Sweetheart 💖✨
        </p>

      </div>

    </div>
  );
}