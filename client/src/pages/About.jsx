// About Page
export default function About() {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO SECTION */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20 text-center px-4">
        <h1 className="text-4xl font-extrabold mb-4">
          About RentEase
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-indigo-100">
          Helping people find their perfect home with ease, comfort,
          and confidence.
        </p>
      </div>

      {/* CONTENT */}
      <div className="py-16 px-4 max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800">
            Who We Are
          </h2>
          <p className="mt-4 text-slate-600 max-w-3xl mx-auto">
            RentEase is a modern real estate platform designed to help
            people buy, sell, and rent properties effortlessly. Our goal
            is to simplify the property search experience and connect
            users with their ideal homes quickly and securely.
          </p>
        </div>

        {/* FEATURES */}
        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">
              Trusted Listings
            </h3>
            <p className="text-slate-600">
              Explore verified properties with accurate details and
              high-quality images to make informed decisions.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">
              Easy Search
            </h3>
            <p className="text-slate-600">
              Find homes quickly using advanced search filters for
              price, location, type, and amenities.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">
              Direct Contact
            </h3>
            <p className="text-slate-600">
              Connect directly with property owners or agents to ask
              questions and schedule visits easily.
            </p>
          </div>

        </div>

        {/* MISSION */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Our Mission
          </h2>
          <p className="text-slate-600 text-lg">
            Our mission is to make the real estate experience simple,
            transparent, and accessible for everyone. Whether you're
            searching for your dream home or listing your property,
            RentEase provides the tools and support you need.
          </p>
        </div>

        {/* CREATOR */}
        <div className="mt-20 text-center border-t pt-8">
          <p className="text-slate-500">
            Built with ❤️ by{" "}
            <span className="font-semibold text-indigo-600">
              Chetan Chauhan
            </span>
          </p>
        </div>

      </div>

    </div>
  );
}
