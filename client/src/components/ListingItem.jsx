import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { MdLocationOn } from "react-icons/md";

export default function ListingItem({ listing }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition duration-300 overflow-hidden w-full sm:w-[330px] group">
      <Link to={`/listing/${listing._id}`}>

        {/* Image */}
        <div className="relative overflow-hidden">
          <img
            src={
              listing.imageUrls[0] ||
              "https://53.fs1.hubspotusercontent-na1.net/hub/53/hubfs/Sales_Blog/real-estate-business-compressor.jpg"
            }
            alt="listing cover"
            className="h-[320px] sm:h-[220px] w-full object-cover group-hover:scale-110 transition duration-500"
          />

          {/* Price Badge */}
          <div className="absolute top-3 left-3 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full shadow">
            $
            {listing.offer
              ? listing.discountPrice.toLocaleString("en-US")
              : listing.regularPrice.toLocaleString("en-US")}
            {listing.type === "rent" && " / mo"}
          </div>

        </div>

        {/* Content */}
        <div className="p-4 flex flex-col gap-2">

          <p className="truncate text-lg font-semibold text-slate-800">
            {listing.name}
          </p>

          <div className="flex items-center gap-1 text-gray-500">
            <MdLocationOn className="h-4 w-4 text-indigo-500" />
            <p className="text-sm truncate">{listing.address}</p>
          </div>

          <p className="text-sm text-gray-600 line-clamp-2">
            {listing.description}
          </p>

          {/* Bed Bath */}
          <div className="flex justify-between text-sm text-gray-700 mt-2">

            <span className="font-medium">
              {listing.bedrooms > 1
                ? `${listing.bedrooms} Beds`
                : `${listing.bedrooms} Bed`}
            </span>

            <span className="font-medium">
              {listing.bathrooms > 1
                ? `${listing.bathrooms} Baths`
                : `${listing.bathrooms} Bath`}
            </span>

          </div>

        </div>
      </Link>
    </div>
  );
}

ListingItem.propTypes = {
  listing: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    imageUrls: PropTypes.arrayOf(PropTypes.string).isRequired,
    address: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    offer: PropTypes.bool.isRequired,
    discountPrice: PropTypes.number.isRequired,
    regularPrice: PropTypes.number.isRequired,
    type: PropTypes.string.isRequired,
    bedrooms: PropTypes.number.isRequired,
    bathrooms: PropTypes.number.isRequired,
  }).isRequired,
};
