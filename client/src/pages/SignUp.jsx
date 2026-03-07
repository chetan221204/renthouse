import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import OAuth from "../components/OAuth";

export default function SignUp() {
  const [formData, setFormData] = useState({});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success === false) {
        setLoading(false);
        setError(data.message);
        return;
      }

      setLoading(false);
      setError(null);
      navigate("/sign-in");

    } catch (error) {
      setLoading(false);
      setError(error.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">

      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-6 text-slate-800">
          Sign Up
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Username"
            className="border p-3 rounded-lg focus:outline-indigo-500"
            id="username"
            onChange={handleChange}
          />

          <input
            type="email"
            placeholder="Email"
            className="border p-3 rounded-lg focus:outline-indigo-500"
            id="email"
            onChange={handleChange}
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-3 rounded-lg focus:outline-indigo-500"
            id="password"
            onChange={handleChange}
          />

          <button
            disabled={loading}
            className="bg-indigo-600 text-white p-3 rounded-lg uppercase hover:bg-indigo-700 transition disabled:opacity-80"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>

          {/* Google OAuth */}
          <OAuth />

        </form>

        <div className="flex justify-center gap-2 mt-6 text-sm">
          <p>Already have an account?</p>
          <Link to="/sign-in">
            <span className="text-indigo-600 font-semibold hover:underline">
              Sign in
            </span>
          </Link>
        </div>

        {error && (
          <p className="text-red-500 text-center mt-4">
            {error}
          </p>
        )}

      </div>

    </div>
  );
}
