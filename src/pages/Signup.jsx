import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password.length < 10) {
      setError("Password must be at least 10 characters.");
      return;
    }
    setError("");
    // TODO: connect your real signup API here
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#F6F5F7] p-4">
      <div className="flex w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl md:min-h-[480px] md:flex-row">
        {/* Orange panel */}
        <div className="flex flex-col items-center justify-center bg-[#FF4B2B] px-8 py-10 text-center text-white md:w-1/2 md:py-0">
          <h2 className="text-3xl font-bold">Welcome Back!</h2>
          <p className="mt-4 max-w-xs text-sm leading-6">
            To keep connected with us please login with your personal info
          </p>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="mt-8 rounded-full border border-white px-12 py-2.5 text-xs font-bold uppercase tracking-wider transition hover:bg-white/10 active:scale-95"
          >
            Sign In
          </button>
        </div>

        {/* Form panel */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center justify-center bg-white px-8 py-10 md:w-1/2"
        >
          <img
            src="/assets/logo.jpeg"
            alt="True Scan AI"
            className="h-28 w-28 object-contain"
          />

          <h1 className="mt-2 text-3xl font-bold text-[#333333]">
            Create Account
          </h1>

          <input
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            autoComplete="name"
            className="mt-6 w-full bg-[#EEEEEE] px-4 py-3 text-sm text-[#333333] placeholder-[#6B6B6B] focus:outline-none focus:ring-2 focus:ring-[#FF4B2B]"
          />
          <input
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            autoComplete="email"
            className="mt-3 w-full bg-[#EEEEEE] px-4 py-3 text-sm text-[#333333] placeholder-[#6B6B6B] focus:outline-none focus:ring-2 focus:ring-[#FF4B2B]"
          />
          <input
            name="password"
            type="password"
            required
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            autoComplete="new-password"
            className="mt-3 w-full bg-[#EEEEEE] px-4 py-3 text-sm text-[#333333] placeholder-[#6B6B6B] focus:outline-none focus:ring-2 focus:ring-[#FF4B2B]"
          />

          {error && (
            <p className="mt-3 text-sm font-medium text-red-600">{error}</p>
          )}

          <button
            type="submit"
            className="mt-6 rounded-full bg-[#FF4B2B] px-12 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#E63E20] active:scale-95"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}