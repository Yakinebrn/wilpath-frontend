import { useState } from "react";
import { GiBearFace } from "react-icons/gi";
import { Link } from "react-router-dom";
import register from "../assets/discover1.jpg";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User Registered:", { name, email, password });
  };
  return (
    <div className="flex">
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-12">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white p-8 rounded-lg border shadow-sm"
        >
          <div className="flex justify-center mb-6">
            <GiBearFace className="text-5xl" />
          </div>
          <h2 className="text-2xl font-bold text-center mb-6">Hey There !</h2>
          <p className="text-center mb-6">
            Enter your name, email and password to register
          </p>
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border rounded "
              placeholder="Enter your Name"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded "
              placeholder="Enter your email adress"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">
              Password:
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded"
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-black text-white p-2 rounded-lg mt-4 cursor-pointer hover:bg-[#242826] transition"
          >
            Sign Up
          </button>
          <p className="mt-6 text-center text-sm flex justify-center gap-2">
            <span>Already have an account ?</span>
            <Link to="/login" className="text-[#a6acb0] hover:text-[#242826]">
              Login
            </Link>
          </p>
        </form>
      </div>
      <div className="hidden md:block w-1/2 bg-white">
        <div className="h-full flex flex-col justify-center items-center">
          <img
            src={register}
            alt="login to th account"
            className="w-[630px] h-[670px] object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Register;
