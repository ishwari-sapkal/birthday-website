import { Link } from "react-router-dom";
import photo2 from "../assets/images/photo3.jpeg";

export default function Story() {
  return (
    <div className="min-h-screen bg-[#161032] text-white p-8">

      <h1 className="text-center text-5xl font-bold mb-12">
        Our Story 📖
      </h1>

      <div className="max-w-5xl mx-auto">

        <img
          src={photo2}
          alt=""
          className="w-full rounded-3xl mb-8"
        />

        <div className="bg-white/10 p-8 rounded-3xl mb-6">
          <h2 className="text-3xl text-pink-300 mb-4">
            🌸 The Beginning
          </h2>

          <p>
            Every beautiful friendship has a beginning.
            This is where our story started.
          </p>
        </div>

        <div className="bg-white/10 p-8 rounded-3xl mb-6">
          <h2 className="text-3xl text-pink-300 mb-4">
            😂 The Chaos Era
          </h2>

          <p>
            Somehow every normal day became memorable,
            funny and chaotic when we were together.
          </p>
        </div>

        <div className="bg-white/10 p-8 rounded-3xl">
          <h2 className="text-3xl text-pink-300 mb-4">
            💖 My Favorite Person
          </h2>

          <p>
            Through every laugh and every memory,
            you remained one of the most important people in my life.
          </p>
        </div>

        <div className="text-center mt-10">
          <Link
            to="/memories"
            className="bg-pink-500 px-8 py-4 rounded-full"
          >
            Continue 📸
          </Link>
        </div>

      </div>
    </div>
  );
}