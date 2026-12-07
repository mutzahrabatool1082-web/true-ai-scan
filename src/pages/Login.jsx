import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // TODO: connect your real login API here
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#F6F5F7] p-4">
      <div className="flex w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl md:min-h-[480px] md:flex-row">
        {/* Orange panel */}
        <div className="flex flex-col items-center justify-center bg-[#FF4B2B] px-8 py-10 text-center text-white md:order-2 md:w-1/2 md:py-0">
          <h2 className="text-3xl font-bold">Hello, Friend!</h2>
          <p className="mt-4 max-w-xs text-sm leading-6">
            Enter your personal details and start your journey with us
          </p>
          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="mt-8 rounded-full border border-white px-12 py-2.5 text-xs font-bold uppercase tracking-wider transition hover:bg-white/10 active:scale-95"
          >
            Sign Up
          </button>
        </div>

        {/* Form panel */}
        <form
          onSubmit={handleLogin}
          className="flex flex-col items-center justify-center bg-white px-8 py-10 md:order-1 md:w-1/2"
        >
          <img
            src="/assets/logo.jpeg"
            alt="True Scan AI"
            className="h-28 w-28 object-contain"
          />

          <h1 className="mt-2 text-3xl font-bold text-[#333333]">Sign In</h1>

          <input
            name="username"
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            autoComplete="username"
            className="mt-6 w-full bg-[#EEEEEE] px-4 py-3 text-sm text-[#333333] placeholder-[#6B6B6B] focus:outline-none focus:ring-2 focus:ring-[#FF4B2B]"
          />
          <input
            name="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            autoComplete="current-password"
            className="mt-3 w-full bg-[#EEEEEE] px-4 py-3 text-sm text-[#333333] placeholder-[#6B6B6B] focus:outline-none focus:ring-2 focus:ring-[#FF4B2B]"
          />

          <button
            type="button"
            onClick={() => navigate("/forgot-password")}
            className="mt-4 text-xs text-[#333333] hover:text-[#FF4B2B]"
          >
            Forgot your password?
          </button>

          <button
            type="submit"
            className="mt-6 rounded-full bg-[#FF4B2B] px-12 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#E63E20] active:scale-95"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}