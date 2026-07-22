import { Link } from "react-router-dom";

export default function Letter() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#24124a] to-[#12081f] text-white flex items-center justify-center p-6">

      <div className="max-w-4xl bg-white/10 backdrop-blur-md rounded-[40px] p-10 shadow-2xl">

        <h1 className="text-center text-5xl font-bold text-pink-300 mb-10">
          A Letter For Unnu 💌
        </h1>

        <div className="leading-9 text-lg text-gray-200">

          <p>Dear Unnu, 💖</p>

          <br />

          <p>
            Happy Birthday to one of the most wonderful people in my life.
          </p>

          <br />

          <p>
            Today is your special day and I wanted to create something
            that would remind you how much you mean to me.
          </p>

          <br />

          <p>
            Thank you for every smile,
            every conversation,
            every laugh,
            every memory,
            and every beautiful moment we've shared together.
          </p>

          <br />

          <p>
            You somehow make ordinary days feel special.
            You bring happiness wherever you go.
          </p>

          <br />

          <p>
            Whenever I think about our memories,
            I always end up smiling.
          </p>

          <br />

          <p>
            I hope this birthday brings you happiness,
            success,
            love,
            peace,
            good health,
            and everything your heart wishes for.
          </p>

          <br />

          <p>
            Never stop smiling.
            Never stop dreaming.
            Never stop being the amazing person you are.
          </p>

          <br />

          <p>
            Because the world genuinely becomes brighter with people like you.
          </p>

          <br />

          <p>
            Thank you for being my friend,
            my comfort person,
            and one of my favorite humans.
          </p>

          <br />

          <p>
            Happy Birthday Sweetheart 🎂✨
          </p>

          <br />

          <p>
            With lots of love,
            <br />
            Ishwari 💖
          </p>

        </div>

        <div className="text-center mt-10">

          <Link
            to="/surprise"
            className="bg-pink-500 hover:bg-pink-400 px-8 py-4 rounded-full"
          >
            Open Final Surprise 🎁
          </Link>

        </div>

      </div>

    </div>
  );
}