import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const longEnough = password.length >= 10;
  const matches = password.length > 0 && password === confirm;
  const canSubmit = longEnough && matches;

  /** @param {any} e */
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (!canSubmit) return;
    // TODO: connect your real reset-password API here
    navigate("/login");
  };

  const inputClass =
    "w-full bg-[#EEEEEE] px-4 py-3 text-sm text-[#333333] placeholder-[#6B6B6B] focus:outline-none focus:ring-2 focus:ring-[#FF4B2B]";

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#F6F5F7] p-4">
      <div className="flex w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl md:min-h-[520px] md:flex-row">
        {/* Orange panel */}
        <div className="flex flex-col items-center justify-center bg-[#FF4B2B] px-8 py-10 text-center text-white md:order-2 md:w-1/2 md:py-0">
          <h2 className="text-3xl font-bold">Remembered It?</h2>
          <p className="mt-4 max-w-xs text-sm leading-6">
            Go back and sign in with your password to continue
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
          className="flex flex-col items-center justify-center bg-white px-8 py-10 md:order-1 md:w-1/2"
        >
          <img
            src="/assets/logo.jpeg"
            alt="True Scan AI"
            className="h-24 w-24 object-contain"
          />

          <h1 className="mt-2 text-center text-3xl font-bold text-[#333333]">
            Change Your Password
          </h1>

          <p className="mt-3 max-w-xs text-center text-sm leading-6 text-[#6B6B6B]">
            Enter a new password below to change your password.
          </p>

          <input
            id="new-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="New password"
            autoComplete="new-password"
            className={"mt-6 " + inputClass}
          />
          <input
            id="confirm-password"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Re-enter new password"
            autoComplete="new-password"
            className={"mt-3 " + inputClass}
          />

          {/* Requirements box */}
          <div className="mt-4 w-full rounded-md border border-[#DDDDDD] px-4 py-3">
            <p className="text-sm text-[#333333]">Your password must contain:</p>
            <p
              className={
                "mt-2 flex items-center gap-2 text-sm " +
                (longEnough
                  ? "font-semibold text-[#0F7B4A]"
                  : "text-[#9CA3AF]")
              }
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
              At least 10 characters in length
            </p>
          </div>

          {submitted && !matches && (
            <p className="mt-3 text-sm font-medium text-red-600">
              Passwords do not match.
            </p>
          )}

          <button
            type="submit"
            className="mt-6 rounded-full bg-[#FF4B2B] px-12 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#E63E20] active:scale-95"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}
