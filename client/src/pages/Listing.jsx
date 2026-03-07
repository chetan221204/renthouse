import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import { useSelector } from "react-redux";
import { Navigation } from "swiper/modules";
import "swiper/css/bundle";
import {
  FaBath,
  FaBed,
  FaChair,
  FaMapMarkerAlt,
  FaParking,
  FaShare,
} from "react-icons/fa";
import Contact from "../components/Contact";

export default function Listing() {
  SwiperCore.use([Navigation]);

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [contact, setContact] = useState(false);

  const params = useParams();
  const { currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        setLoading(true);

        const res = await fetch(`/api/listing/get/${params.listingId}`);
        const data = await res.json();

        if (data.success === false) {
          setError(true);
          setLoading(false);
          return;
        }

        setListing(data);
        setLoading(false);
        setError(false);
      } catch (error) {
        setError(true);
        setLoading(false);
      }
    };

    fetchListing();
  }, [params.listingId]);

  return (
    <main className="bg-gray-50 min-h-screen">

      {loading && (
        <p className="text-center text-2xl mt-10 text-gray-500">
          Loading property...
        </p>
      )}

      {error && (
        <p className="text-center text-2xl mt-10 text-red-500">
          Something went wrong!
        </p>
      )}

      {listing && !loading && !error && (
        <div>

          {/* IMAGE SLIDER */}
          <Swiper navigation>
            {listing.imageUrls.map((url) => (
              <SwiperSlide key={url}>
                <div
                  className="h-[550px]"
                  style={{
                    background: `url(${url}) center no-repeat`,
                    backgroundSize: "cover",
                  }}
                ></div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* SHARE BUTTON */}
          <div className="fixed top-[15%] right-[4%] z-10 bg-white shadow-lg rounded-full w-12 h-12 flex items-center justify-center cursor-pointer hover:scale-110 transition">
            <FaShare
              className="text-gray-600"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
            />
          </div>

          {copied && (
            <p className="fixed top-[25%] right-[5%] bg-black text-white px-3 py-1 rounded-md text-sm">
              Link copied!
            </p>
          )}

          {/* PROPERTY DETAILS */}
          <div className="max-w-5xl mx-auto p-6 my-8 bg-white rounded-xl shadow">

            {/* TITLE & PRICE */}
            <h1 className="text-3xl font-bold text-slate-800">
              {listing.name}
            </h1>

            <p className="text-2xl font-semibold text-indigo-600 mt-2">
              $
              {listing.offer
                ? listing.discountPrice.toLocaleString("en-US")
                : listing.regularPrice.toLocaleString("en-US")}
              {listing.type === "rent" && " / month"}
            </p>

            {/* LOCATION */}
            <p className="flex items-center gap-2 text-gray-600 mt-3">
              <FaMapMarkerAlt className="text-green-600" />
              {listing.address}
            </p>

            {/* TAGS */}
            <div className="flex gap-3 mt-4 flex-wrap">

              <span className="bg-indigo-600 text-white px-4 py-1 rounded-full text-sm">
                {listing.type === "rent" ? "For Rent" : "For Sale"}
              </span>

              {listing.offer && (
                <span className="bg-green-600 text-white px-4 py-1 rounded-full text-sm">
                  $
                  {+listing.regularPrice - +listing.discountPrice} OFF
                </span>
              )}

            </div>

            {/* DESCRIPTION */}
            <p className="mt-6 text-gray-700 leading-relaxed">
              <span className="font-semibold text-black">Description: </span>
              {listing.description}
            </p>

            {/* PROPERTY FEATURES */}
            <ul className="flex flex-wrap gap-6 mt-6 text-slate-700 font-semibold">

              <li className="flex items-center gap-2">
                <FaBed />
                {listing.bedrooms} {listing.bedrooms > 1 ? "Beds" : "Bed"}
              </li>

              <li className="flex items-center gap-2">
                <FaBath />
                {listing.bathrooms} {listing.bathrooms > 1 ? "Baths" : "Bath"}
              </li>

              <li className="flex items-center gap-2">
                <FaParking />
                {listing.parking ? "Parking" : "No Parking"}
              </li>

              <li className="flex items-center gap-2">
                <FaChair />
                {listing.furnished ? "Furnished" : "Unfurnished"}
              </li>

            </ul>

            {/* CONTACT BUTTON */}
            {currentUser && listing.userRef !== currentUser._id && !contact && (
              <button
                onClick={() => setContact(true)}
                className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
              >
                Contact Landlord
              </button>
            )}

            {contact && <Contact listing={listing} />}

          </div>
        </div>
      )}
    </main>
  );
}

