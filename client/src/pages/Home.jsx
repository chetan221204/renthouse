import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import SwiperCore from "swiper";
import "swiper/css/bundle";
import ListingItem from "../components/ListingItem";

export default function Home() {
  const [offerListings, setOfferListings] = useState([]);
  const [saleListings, setSaleListings] = useState([]);
  const [rentListings, setRentListings] = useState([]);
  const [loading, setLoading] = useState(true);

  SwiperCore.use([Navigation]);

  useEffect(() => {
    const fetchOfferListings = async () => {
      try {
        const res = await fetch("/api/listing/get?offer=true&limit=4");
        const data = await res.json();
        setOfferListings(data);
        fetchRentListings();
      } catch (error) {
        console.log(error);
      }
    };

    const fetchRentListings = async () => {
      try {
        const res = await fetch("/api/listing/get?type=rent&limit=4");
        const data = await res.json();
        setRentListings(data);
        fetchSaleListings();
      } catch (error) {
        console.log(error);
      }
    };

    const fetchSaleListings = async () => {
      try {
        const res = await fetch("/api/listing/get?type=sale&limit=4");
        const data = await res.json();
        setSaleListings(data);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    };

    fetchOfferListings();
  }, []);

  return (
    <div>

      {/* HERO SECTION */}
      <div
        className="relative h-[560px] flex items-center justify-center bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa')",
        }}
      >

        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 via-black/70 to-indigo-900/80"></div>

        <div className="absolute w-[420px] h-[420px] bg-indigo-500 opacity-30 rounded-full blur-3xl animate-pulse top-10 left-10"></div>
        <div className="absolute w-[420px] h-[420px] bg-purple-500 opacity-30 rounded-full blur-3xl animate-pulse bottom-10 right-10"></div>

        <div className="relative backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-10 max-w-3xl text-center shadow-2xl hover:scale-[1.02] transition duration-500">

          <h1 className="font-extrabold text-4xl lg:text-6xl text-white leading-tight tracking-tight">
            Find your next
            <span className="bg-gradient-to-r from-yellow-300 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
              {" "}Perfect
            </span>
            <br />
            place with ease
          </h1>

          <p className="text-gray-200 mt-4 text-sm sm:text-lg">
            RentEase helps you discover modern homes effortlessly.
            <br />
            Explore thousands of beautiful properties for rent or sale.
          </p>

          <Link
            to={"/search"}
            className="inline-block mt-6 bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-3 rounded-full text-white font-semibold shadow-lg hover:scale-110 hover:shadow-2xl transition duration-300"
          >
            Explore Properties
          </Link>

        </div>
      </div>

      {/* FEATURED SLIDER */}
      {offerListings.length > 0 && (
        <div className="my-10">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-6">
            Featured Properties
          </h2>

          <Swiper navigation>
            {offerListings.map((listing) => (
              <SwiperSlide key={listing._id}>
                <div
                  style={{
                    background: `url(${listing.imageUrls[0]}) center no-repeat`,
                    backgroundSize: "cover",
                  }}
                  className="h-[500px]"
                ></div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      {/* LISTINGS */}
      <div className="max-w-6xl mx-auto p-3 flex flex-col gap-10 my-12">

        {loading && (
          <p className="text-center text-gray-500">Loading listings...</p>
        )}

        {/* OFFERS */}
        {offerListings.length > 0 && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-slate-800">
                Recent Offers
              </h2>

              <Link
                className="text-sm text-indigo-600 hover:underline"
                to={"/search?offer=true"}
              >
                View all
              </Link>
            </div>

            <div className="flex flex-wrap gap-4">
              {offerListings.map((listing) => (
                <div
                  key={listing._id}
                  className="hover:scale-105 hover:shadow-xl transition duration-300"
                >
                  <ListingItem listing={listing} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RENT */}
        {rentListings.length > 0 && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-slate-800">
                Places for Rent
              </h2>

              <Link
                className="text-sm text-indigo-600 hover:underline"
                to={"/search?type=rent"}
              >
                View all
              </Link>
            </div>

            <div className="flex flex-wrap gap-4">
              {rentListings.map((listing) => (
                <div
                  key={listing._id}
                  className="hover:scale-105 hover:shadow-xl transition duration-300"
                >
                  <ListingItem listing={listing} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SALE */}
        {saleListings.length > 0 && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-slate-800">
                Places for Sale
              </h2>

              <Link
                className="text-sm text-indigo-600 hover:underline"
                to={"/search?type=sale"}
              >
                View all
              </Link>
            </div>

            <div className="flex flex-wrap gap-4">
              {saleListings.map((listing) => (
                <div
                  key={listing._id}
                  className="hover:scale-105 hover:shadow-xl transition duration-300"
                >
                  <ListingItem listing={listing} />
                </div>
              ))}
            </div>
          </div>
        )}


      </div>

  
    </div>
  );
}

