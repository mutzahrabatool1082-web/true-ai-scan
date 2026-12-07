import { useNavigate } from "react-router-dom";

export default function SplashScreen() {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden bg-[#FF8A00] px-6 py-12">
      {/* Decorative circles */}
      <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-white/10" />
      <div className="absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-white/10" />

      {/* Top spacer */}
      <div />

      {/* Logo block */}
      <div className="z-10 flex flex-col items-center">
        <div className="h-72 w-72 overflow-hidden rounded-[2.5rem] bg-white shadow-2xl sm:h-80 sm:w-80">
          <img
            src="/assets/logo.jpeg"
            alt="True Scan AI"
            className="h-full w-full scale-150 object-cover"
          />
        </div>
      </div>

      {/* Bottom actions */}
      <div className="z-10 flex w-full max-w-sm flex-col items-center gap-4">
        <button
          onClick={() => navigate("/login")}
          className="w-full rounded-full bg-white py-3.5 text-base font-bold text-[#FF8A00] shadow-lg transition hover:scale-[1.02] hover:bg-orange-50 active:scale-95"
        >
          Get Started
        </button>

        <button
          onClick={() => navigate("/signup")}
          className="text-sm font-semibold text-white underline-offset-4 hover:underline"
        >
          Create an account
        </button>
      </div>
    </div>
  );
}