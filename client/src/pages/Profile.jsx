import { useSelector, useDispatch } from "react-redux";
import { useRef, useState, useEffect } from "react";
import {
  getDownloadURL,
  getStorage,
  ref,
  uploadBytesResumable,
} from "firebase/storage";
import { app } from "../firebase";
import {
  updateUserStart,
  updateUserSuccess,
  updateUserFailure,
  deleteUserFailure,
  deleteUserStart,
  deleteUserSuccess,
  signOutUserStart,
} from "../redux/user/userSlice";
import { Link } from "react-router-dom";

export default function Profile() {
  const fileRef = useRef(null);
  const dispatch = useDispatch();

  const { currentUser, loading, error } = useSelector((state) => state.user);

  const [file, setFile] = useState(undefined);
  const [filePerc, setFilePerc] = useState(0);
  const [fileUploadError, setFileUploadError] = useState(false);
  const [formData, setFormData] = useState({});
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [showListingsError, setShowListingsError] = useState(false);
  const [userListings, setUserListings] = useState([]);

  useEffect(() => {
    if (file) {
      handleFileUpload(file);
    }
  }, [file]);

  /* FILE UPLOAD */
  const handleFileUpload = (file) => {
    const storage = getStorage(app);
    const fileName = new Date().getTime() + file.name;
    const storageRef = ref(storage, fileName);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setFilePerc(Math.round(progress));
      },
      (error) => {
        setFileUploadError(true);
        console.log(error);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) =>
          setFormData({ ...formData, avatar: downloadURL })
        );
      }
    );
  };

  /* INPUT CHANGE */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  /* UPDATE USER */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      dispatch(updateUserStart());

      const res = await fetch(`/api/user/update/${currentUser._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success === false) {
        dispatch(updateUserFailure(data.message));
        return;
      }

      dispatch(updateUserSuccess(data));
      setUpdateSuccess(true);
    } catch (error) {
      dispatch(updateUserFailure(error.message));
    }
  };

  /* DELETE USER */
  const handleDeleteUser = async () => {
    try {
      dispatch(deleteUserStart());

      const res = await fetch(`/api/user/delete/${currentUser._id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (data.success === false) {
        dispatch(deleteUserFailure(data.message));
        return;
      }

      dispatch(deleteUserSuccess(data));
    } catch (error) {
      dispatch(deleteUserFailure(error.message));
    }
  };

  /* SIGN OUT */
  const handleSignOut = async () => {
    try {
      dispatch(signOutUserStart());

      const res = await fetch("/api/auth/signout");
      const data = await res.json();

      if (data.success === false) {
        dispatch(deleteUserFailure(data.message));
        return;
      }

      dispatch(deleteUserSuccess(data));
    } catch (error) {
      dispatch(deleteUserFailure(error.message));
    }
  };

  /* SHOW USER LISTINGS */
  const handleShowListings = async () => {
    try {
      setShowListingsError(false);

      const res = await fetch(`/api/user/listings/${currentUser._id}`);
      const data = await res.json();

      if (data.success === false) {
        setShowListingsError(true);
        return;
      }

      setUserListings(data);
    } catch (error) {
      setShowListingsError(true);
    }
  };

  /* DELETE LISTING */
  const handleListingDelete = async (listingId) => {
    try {
      const res = await fetch(`/api/listing/delete/${listingId}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (data.success === false) {
        console.log(data.message);
        return;
      }

      setUserListings((prev) =>
        prev.filter((listing) => listing._id !== listingId)
      );
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-8">

      <h1 className="text-3xl font-semibold text-center mb-6">Profile</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        <input
          onChange={(e) => setFile(e.target.files[0])}
          type="file"
          ref={fileRef}
          hidden
          accept="image/*"
        />

        <img
          onClick={() => fileRef.current.click()}
          src={formData.avatar || currentUser.avatar}
          alt="profile"
          className="rounded-full h-28 w-28 object-cover cursor-pointer self-center border-4 border-indigo-500 hover:scale-105 transition"
        />

        <p className="text-sm text-center">
          {fileUploadError ? (
            <span className="text-red-700">
              Image upload failed (max 2MB)
            </span>
          ) : filePerc > 0 && filePerc < 100 ? (
            <span className="text-gray-600">Uploading {filePerc}%</span>
          ) : filePerc === 100 ? (
            <span className="text-green-600">Upload complete!</span>
          ) : null}
        </p>

        <input
          type="text"
          placeholder="Username"
          defaultValue={currentUser.username}
          id="username"
          className="border p-3 rounded-lg"
          onChange={handleChange}
        />

        <input
          type="email"
          placeholder="Email"
          id="email"
          defaultValue={currentUser.email}
          className="border p-3 rounded-lg"
          onChange={handleChange}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={handleChange}
          id="password"
          className="border p-3 rounded-lg"
        />

        <button
          disabled={loading}
          className="bg-indigo-600 text-white rounded-lg p-3 uppercase hover:bg-indigo-700 transition"
        >
          {loading ? "Updating..." : "Update Profile"}
        </button>

        <Link
          className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-3 rounded-lg uppercase text-center hover:scale-105 transition"
          to={"/create-listing"}
        >
          Create Listing
        </Link>

      </form>

      <div className="flex justify-between mt-6">
        <span
          onClick={handleDeleteUser}
          className="text-red-600 cursor-pointer hover:underline"
        >
          Delete Account
        </span>

        <span
          onClick={handleSignOut}
          className="text-red-600 cursor-pointer hover:underline"
        >
          Sign Out
        </span>
      </div>

      <p className="text-red-700 mt-4">{error && error}</p>
      <p className="text-green-700 mt-4">
        {updateSuccess && "User updated successfully!"}
      </p>

      <button
        onClick={handleShowListings}
        className="mt-6 text-indigo-600 font-semibold hover:underline w-full"
      >
        Show My Listings
      </button>

      {showListingsError && (
        <p className="text-red-700 mt-4">Error loading listings</p>
      )}

      {userListings && userListings.length > 0 && (
        <div className="flex flex-col gap-4 mt-8">

          <h2 className="text-center text-2xl font-semibold">
            Your Listings
          </h2>

          {userListings.map((listing) => (
            <div
              key={listing._id}
              className="bg-white shadow rounded-xl p-4 flex items-center gap-4 hover:shadow-xl transition"
            >

              <Link to={`/listing/${listing._id}`}>
                <img
                  src={listing.imageUrls[0]}
                  alt="listing"
                  className="h-16 w-16 object-cover rounded"
                />
              </Link>

              <Link
                className="flex-1 font-semibold text-slate-700 hover:underline truncate"
                to={`/listing/${listing._id}`}
              >
                {listing.name}
              </Link>

              <div className="flex flex-col gap-1">

                <button
                  onClick={() => handleListingDelete(listing._id)}
                  className="text-red-600 hover:underline uppercase text-sm"
                >
                  Delete
                </button>

                <Link to={`/update-listing/${listing._id}`}>
                  <button className="text-indigo-600 hover:underline uppercase text-sm">
                    Edit
                  </button>
                </Link>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}
