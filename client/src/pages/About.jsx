import { FaHome, FaSearchLocation, FaUserFriends } from "react-icons/fa";

export default function About() {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO SECTION */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-28 text-center">

        {/* floating shapes */}
        <div className="absolute w-72 h-72 bg-white opacity-10 rounded-full blur-3xl top-10 left-10 animate-pulse"></div>
        <div className="absolute w-72 h-72 bg-white opacity-10 rounded-full blur-3xl bottom-10 right-10 animate-pulse"></div>

        <h1 className="text-5xl font-extrabold mb-6 tracking-tight">
          About RentEase
        </h1>

        <p className="max-w-2xl mx-auto text-lg text-indigo-100">
          A modern platform designed to make renting, buying, and selling homes
          easier, faster, and more reliable.
        </p>

      </div>

      {/* CONTENT */}
      <div className="py-20 px-4 max-w-6xl mx-auto">

        {/* WHO WE ARE */}
        <div className="text-center mb-16">

          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Who We Are
          </h2>

          <p className="text-slate-600 max-w-3xl mx-auto text-lg leading-relaxed">
            RentEase is a modern real estate platform that connects people
            with their perfect homes. Whether you're looking to rent,
            buy, or sell a property, our platform makes the process simple,
            transparent, and stress-free.
          </p>

        </div>

        {/* FEATURES */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* CARD 1 */}
          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-2xl transition transform hover:-translate-y-2 text-center">

            <FaHome className="text-indigo-600 text-4xl mx-auto mb-4" />

            <h3 className="text-xl font-semibold mb-3">
              Trusted Listings
            </h3>

            <p className="text-slate-600">
              Browse verified properties with accurate information and
              high-quality images so you can make confident decisions.
            </p>

          </div>

          {/* CARD 2 */}
          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-2xl transition transform hover:-translate-y-2 text-center">

            <FaSearchLocation className="text-indigo-600 text-4xl mx-auto mb-4" />

            <h3 className="text-xl font-semibold mb-3">
              Smart Search
            </h3>

            <p className="text-slate-600">
              Use powerful search filters to find homes by price,
              location, amenities, and property type instantly.
            </p>

          </div>

          {/* CARD 3 */}
          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-2xl transition transform hover:-translate-y-2 text-center">

            <FaUserFriends className="text-indigo-600 text-4xl mx-auto mb-4" />

            <h3 className="text-xl font-semibold mb-3">
              Direct Contact
            </h3>

            <p className="text-slate-600">
              Communicate directly with property owners or agents
              to ask questions and schedule visits easily.
            </p>

          </div>

        </div>

        {/* MISSION */}
        <div className="mt-24 text-center max-w-3xl mx-auto">

          <h2 className="text-4xl font-bold text-slate-800 mb-6">
            Our Mission
          </h2>

          <p className="text-slate-600 text-lg leading-relaxed">
            Our mission is to simplify the real estate experience by
            creating a platform that is transparent, efficient, and
            accessible to everyone. RentEase helps users find homes,
            connect with property owners, and make better decisions.
          </p>

        </div>

        {/* CREATOR */}
        <div className="mt-24 text-center">

          <div className="inline-block bg-white shadow-lg px-8 py-6 rounded-2xl hover:shadow-2xl transition">

            <p className="text-slate-600 text-lg">
              Built with ❤️ by
            </p>

            <p className="text-2xl font-bold text-indigo-600 mt-2">
              Chetan Chauhan
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}
