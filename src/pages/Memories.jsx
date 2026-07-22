import { Link } from "react-router-dom";

import photo1 from "../assets/images/photo1.jpeg";
import photo2 from "../assets/images/photo2.jpeg";
import photo3 from "../assets/images/photo3.jpeg";
import photo4 from "../assets/images/photo4.jpeg";
import photo5 from "../assets/images/photo5.jpeg";
import photo6 from "../assets/images/photo6.jpeg";
import photo7 from "../assets/images/photo7.jpeg";
import photo8 from "../assets/images/photo8.jpeg";
import photo9 from "../assets/images/photo9.jpeg";
import photo10 from "../assets/images/photo10.jpeg";
import photo11 from "../assets/images/photo11.jpeg";
import photo12 from "../assets/images/photo12.jpeg";
import photo13 from "../assets/images/photo13.jpeg";
import photo14 from "../assets/images/photo14.jpeg";


export default function Memories() {
  const photos = [
  photo1,
  photo2,
  photo3,
  photo4,
  photo5,
  photo6,
  photo7,
  photo8,
  photo9,
  photo10,
  photo11,
  photo12,
  photo13,
  photo14,
];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] text-white px-6 py-16">

      {/* Heading */}

      <h1 className="text-center text-5xl md:text-6xl font-bold text-pink-300 mb-8">
        Our Memories 📸
      </h1>

      {/* Emotional Message */}

      <div className="max-w-4xl mx-auto text-center mb-16">

        <p className="text-lg md:text-xl leading-9 text-gray-200">

  Every time I look at these photos, I smile.

  <br /><br />

  Not because they're just pictures,
  but because they hold pieces of some of the happiest moments of my life.

  <br /><br />

  It's hard to believe how quickly time has passed.
  It feels like these memories were made just yesterday,
  yet somehow they've already become moments we can never relive again.

  <br /><br />

  We may forget the exact words we said,
  the little details,
  or the reasons we laughed so much.

  But we'll never forget how happy we were together.

  <br /><br />

  These photos are more than memories to me.
  They're reminders of beautiful moments,
  genuine smiles,
  endless laughter,
  and a friendship that means so much.

  <br /><br />

  No matter where life takes us,
  these memories will always have a special place in my heart. 💖✨

</p>
      </div>

      {/* Featured Image */}

      <div className="max-w-5xl mx-auto mb-16">

        <div className="bg-white/10 backdrop-blur-md p-4 rounded-[35px] shadow-2xl">

          <img
            src={photo1}
            alt=""
            className="w-full rounded-[25px] max-h-[650px] object-cover border-4 border-pink-300"
          />

        </div>

      </div>

      {/* Memory Wall */}

      <h2 className="text-center text-3xl md:text-4xl text-pink-200 mb-10">
        A Collection Of Smiles 🌙
      </h2>

      <div className="max-w-7xl mx-auto columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">

        {photos.map((photo, index) => (
          <div
            key={index}
            className="break-inside-avoid mb-6"
          >
            <div
              className="
              bg-white
              p-3
              rounded-[30px]
              shadow-2xl
              hover:scale-105
              transition-all
              duration-300
              "
            >
              <img
                src={photo}
                alt=""
                className="w-full rounded-[20px]"
              />
            </div>
          </div>
        ))}

      </div>

      {/* Bottom Message */}

      <div className="max-w-3xl mx-auto text-center mt-20">

        <p className="text-lg text-gray-300 leading-8">

  Time may pass,
  but these memories will always stay close to my heart.

  <br /><br />

  Every photo reminds me of the laughter,
  happiness, and beautiful moments we shared together. 💖

</p>

      </div>

      {/* Next Button */}

      <div className="text-center mt-16">

        <Link
          to="/letter"
          className="
          bg-pink-500
          hover:bg-pink-400
          px-10
          py-4
          rounded-full
          text-lg
          font-semibold
          transition
          "
        >
          Read My Letter 💌
        </Link>

      </div>

    </div>
  );
}