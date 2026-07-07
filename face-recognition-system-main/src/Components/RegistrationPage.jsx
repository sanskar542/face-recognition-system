import React, { useState } from "react";
import CameraCapture from "./CameraCapture";
import {
  User,
  Phone,
  Mail,
  Camera,
  UserPlus,
  Lock,
  ShieldCheck,
} from "lucide-react";

const RegistrationForm = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");

  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") setName(value);
    else if (name === "mobile") setMobile(value);
    else if (name === "email") setEmail(value);
  };

  const openCamera = () => {
    setShowCamera(true);
  };

  const handleCapture = (image) => {
    setCapturedImage(image);
    setShowCamera(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const formData = {
      name,
      mobile,
      email,
    };

    console.log(formData);

    setShowCamera(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center p-6">

      {/* Background Blur */}
      <div className="absolute w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl top-10 left-10"></div>
      <div className="absolute w-80 h-80 bg-purple-500/20 rounded-full blur-3xl bottom-10 right-10"></div>

      <div className="relative max-w-6xl w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden">

        <div className="grid lg:grid-cols-2">

          {/* LEFT SIDE */}

          <div className="p-10 text-white flex flex-col justify-center bg-gradient-to-br from-indigo-700/40 to-cyan-600/30">

            <div className="w-20 h-20 rounded-full bg-cyan-500 flex items-center justify-center shadow-lg">
              <ShieldCheck size={40} />
            </div>

            <h1 className="text-5xl font-bold mt-8">
              Face Recognition
            </h1>

            <p className="mt-6 text-gray-200 leading-7">
              Register yourself securely using AI powered Face Recognition.
              Capture your face once and unlock seamless authentication.
            </p>

            <div className="mt-10">

              {capturedImage ? (
                <img
                  src={capturedImage}
                  alt="Captured"
                  className="rounded-2xl border-4 border-cyan-400 shadow-xl w-72"
                />
              ) : (
                <div className="w-72 h-72 rounded-2xl border-2 border-dashed border-cyan-400 flex items-center justify-center text-gray-300">
                  No Face Captured
                </div>
              )}

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="bg-white p-10">

            <h2 className="text-3xl font-bold text-slate-800">
              Create Account
            </h2>

            <p className="text-gray-500 mt-2">
              Register your information below
            </p>

            <form
              onSubmit={handleFormSubmit}
              className="space-y-6 mt-8"
            >

              {/* Name */}

              <div>

                <label className="text-sm font-semibold text-gray-600">
                  Full Name
                </label>

                <div className="flex items-center mt-2 border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-cyan-500">

                  <User className="text-gray-400" size={20} />

                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={handleInputChange}
                    placeholder="Enter Full Name"
                    className="w-full ml-3 outline-none"
                  />

                </div>

              </div>

              {/* Mobile */}

              <div>

                <label className="text-sm font-semibold text-gray-600">
                  Mobile Number
                </label>

                <div className="flex items-center mt-2 border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-cyan-500">

                  <Phone className="text-gray-400" size={20} />

                  <input
                    type="tel"
                    name="mobile"
                    value={mobile}
                    onChange={handleInputChange}
                    placeholder="Enter Mobile Number"
                    className="w-full ml-3 outline-none"
                  />

                </div>

              </div>

              {/* Email */}

              <div>

                <label className="text-sm font-semibold text-gray-600">
                  Email Address
                </label>

                <div className="flex items-center mt-2 border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-cyan-500">

                  <Mail className="text-gray-400" size={20} />

                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={handleInputChange}
                    placeholder="Enter Email Address"
                    className="w-full ml-3 outline-none"
                  />

                </div>

              </div>

              {/* Capture */}

              <button
                type="button"
                onClick={openCamera}
                className="w-full flex justify-center items-center gap-3 bg-cyan-600 hover:bg-cyan-700 text-white py-4 rounded-xl font-semibold transition"
              >
                <Camera size={20} />
                Capture Face
              </button>

              {/* Buttons */}

              <div className="grid grid-cols-2 gap-4">

                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold flex justify-center items-center gap-2 transition"
                >
                  <UserPlus size={18} />
                  Register
                </button>

                <button
                  type="button"
                  className="bg-slate-800 hover:bg-black text-white py-3 rounded-xl font-semibold flex justify-center items-center gap-2 transition"
                >
                  <Lock size={18} />
                  Unlock
                </button>

              </div>

            </form>

          </div>

        </div>

      </div>

      {/* Camera Popup */}

      {showCamera && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50">

          <div className="bg-white rounded-3xl p-8 shadow-2xl">

            <CameraCapture onCapture={handleCapture} />

            <button
              onClick={() => setShowCamera(false)}
              className="w-full mt-5 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold"
            >
              Close Camera
            </button>

          </div>

        </div>
      )}
    </div>
  );
};

export default RegistrationForm;