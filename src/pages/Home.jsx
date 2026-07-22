import { Link } from "react-router-dom";
import photo1 from "../assets/images/photo13.jpeg";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] text-white relative overflow-hidden">

      <div className="absolute top-20 left-10 text-2xl animate-pulse">✨</div>
      <div className="absolute top-40 right-20 text-xl animate-pulse">⭐</div>
      <div className="absolute bottom-32 left-20 text-xl animate-pulse">💖</div>

      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">

        <h3 className="text-pink-300 tracking-[8px] mb-4">
          WELCOME TO
        </h3>

        <h1 className="text-6xl md:text-8xl font-bold mb-6">
          UNNUVERSE ✨
        </h1>

        <img
          src={photo1}
          alt=""
          className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-pink-300 shadow-2xl"
        />

        <p className="max-w-2xl mt-8 text-lg text-gray-200 leading-8">
          A little universe created specially for Unnu 💖
          <br />
          Filled with memories, laughter, friendship and magic.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mt-10 max-w-3xl">

          <div className="bg-white/10 p-4 rounded-3xl">
            🌸 Queen Of Smiles
          </div>

          <div className="bg-white/10 p-4 rounded-3xl">
            🎀 Certified Sweetheart
          </div>

          <div className="bg-white/10 p-4 rounded-3xl">
            💖 Favorite Human
          </div>

          <div className="bg-white/10 p-4 rounded-3xl">
            ✨ Professional Yapper
          </div>

        </div>

        <Link
          to="/story"
          className="mt-10 bg-pink-500 px-8 py-4 rounded-full"
        >
          Start Journey 🌙
        </Link>

      </div>

    </div>
  );
}