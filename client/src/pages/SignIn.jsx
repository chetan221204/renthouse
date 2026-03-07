import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  signInStart,
  signInSuccess,
  signInFailure,
} from "../redux/user/userSlice";
import OAuth from "../components/OAuth";

export default function SignIn() {
  const [formData, setFormData] = useState({});
  const { loading, error } = useSelector((state) => state.user);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      dispatch(signInStart());

      const res = await fetch("/api/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success === false) {
        dispatch(signInFailure(data.message));
        return;
      }

      dispatch(signInSuccess(data));
      navigate("/");
    } catch (error) {
      dispatch(signInFailure(error.message));
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">

      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-6 text-slate-800">
          Sign In
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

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
            {loading ? "Signing In..." : "Sign In"}
          </button>

          {/* Google OAuth */}
          <OAuth />

        </form>

        <div className="flex justify-center gap-2 mt-6 text-sm">
          <p>Don't have an account?</p>
          <Link to="/sign-up">
            <span className="text-indigo-600 font-semibold hover:underline">
              Sign up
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
