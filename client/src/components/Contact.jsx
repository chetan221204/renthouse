import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const Contact = ({ listing }) => {
  const [landlord, setLandlord] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const onChange = (e) => {
    setMessage(e.target.value);
  };

  useEffect(() => {
    const fetchLandlord = async () => {
      try {
        const res = await fetch(`/api/user/${listing.userRef}`);
        const data = await res.json();
        setLandlord(data);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setError("Failed to load landlord information.");
        setLoading(false);
      }
    };

    fetchLandlord();
  }, [listing.userRef]);

  if (loading) {
    return <p className="text-sm text-gray-500">Loading contact info...</p>;
  }

  if (error) {
    return <p className="text-red-500 text-sm">{error}</p>;
  }

  return (
    landlord && (
      <div className="flex flex-col gap-4 mt-4 bg-white p-4 rounded-xl shadow">

        <p className="text-sm text-gray-700">
          Contact <span className="font-semibold">{landlord.username}</span> for{" "}
          <span className="font-semibold">{listing.name.toLowerCase()}</span>
        </p>

        <textarea
          name="message"
          id="message"
          rows="3"
          value={message}
          onChange={onChange}
          placeholder="Write your message here..."
          className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
        />

        <Link
          to={`mailto:${landlord.email}?subject=Regarding ${listing.name}&body=${message}`}
          className={`text-white text-center p-3 rounded-lg font-medium transition
          ${
            message
              ? "bg-indigo-600 hover:bg-indigo-700"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Send Message
        </Link>

      </div>
    )
  );
};

Contact.propTypes = {
  listing: PropTypes.shape({
    userRef: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
  }).isRequired,
};

export default Contact;
