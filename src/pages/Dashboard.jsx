import { useState } from "react";
import { useNavigate } from "react-router-dom";

/* ---------- Icons ---------- */
/** @param {{ className?: string, children?: any }} props */
function Svg({ className, children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className || "h-6 w-6 shrink-0"}
    >
      {children}
    </svg>
  );
}

/** @param {{ className?: string }} props */
function HomeIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M3 11l9-8 9 8" />
      <path d="M5 10v10h14V10" />
    </Svg>
  );
}

/** @param {{ className?: string }} props */
function TextIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 6h16M4 12h16M4 18h10" />
    </Svg>
  );
}

/** @param {{ className?: string }} props */
function ImageIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="1.5" />
      <path d="M21 16l-5-5-8 8" />
    </Svg>
  );
}

/** @param {{ className?: string }} props */
function AudioIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2" />
    </Svg>
  );
}

/** @param {{ className?: string }} props */
function VideoIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path d="M16 10l5-3v10l-5-3" />
    </Svg>
  );
}

/* ---------- Data ---------- */
const navItems = [
  { label: "Dashboard", path: "/dashboard", Icon: HomeIcon },
  { label: "Text", path: "/text-workspace", Icon: TextIcon },
  { label: "Image", path: "/image-workspace", Icon: ImageIcon },
  { label: "Audio", path: "/audio-workspace", Icon: AudioIcon },
  { label: "Video", path: "/video-workspace", Icon: VideoIcon },
];

const scanCards = [
  {
    title: "Text Scan",
    desc: "Check if text was written by AI or a human.",
    path: "/text-workspace",
    Icon: TextIcon,
  },
  {
    title: "Image Scan",
    desc: "Detect AI-generated or edited images.",
    path: "/image-workspace",
    Icon: ImageIcon,
  },
  {
    title: "Audio Scan",
    desc: "Find cloned voices and synthetic audio.",
    path: "/audio-workspace",
    Icon: AudioIcon,
  },
  {
    title: "Video Scan",
    desc: "Spot deepfakes and manipulated videos.",
    path: "/video-workspace",
    Icon: VideoIcon,
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  // TODO: replace with the real logged-in user
  const user = { name: "User", email: "user@example.com" };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F6F5F7]">
      {/* ---------- Top header ---------- */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-[#FF4B2B] px-4 shadow-md sm:px-6">
        {/* Logo (left) */}
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-3"
          aria-label="True Scan AI home"
        >
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-white">
            <img
              src="/assets/logo.jpeg"
              alt="True Scan AI"
              className="h-full w-full scale-150 object-cover"
            />
          </span>
          <span className="hidden text-lg font-bold text-white sm:block">
            True Scan AI
          </span>
        </button>

        {/* Profile (right) */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Profile menu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg font-bold text-[#FF4B2B] shadow transition hover:scale-105 active:scale-95"
          >
            {user.name.charAt(0).toUpperCase()}
          </button>

          {menuOpen && (
            <>
              {/* click-away layer */}
              <button
                className="fixed inset-0 z-40 cursor-default"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              />
              <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl bg-white shadow-2xl">
                <div className="border-b border-[#EEEEEE] px-4 py-3">
                  <p className="text-sm font-bold text-[#333333]">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-[#6B6B6B]">
                    {user.email}
                  </p>
                </div>
                <button
                  onClick={() => navigate("/history")}
                  className="w-full px-4 py-3 text-left text-sm font-semibold text-[#333333] hover:bg-[#FFF1ED]"
                >
                  History
                </button>
                <button
                  onClick={() => navigate("/login")}
                  className="w-full px-4 py-3 text-left text-sm font-semibold text-[#FF4B2B] hover:bg-[#FFF1ED]"
                >
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {/* ---------- Body: tabs (top on mobile, left on desktop) + content ---------- */}
      <div className="flex flex-1 flex-col md:flex-row">
        {/* Navigation tabs (orange) */}
        <nav className="sticky top-16 z-20 flex gap-2 overflow-x-auto bg-[#FF7A3D] px-3 py-3 shadow-md md:static md:w-60 md:shrink-0 md:flex-col md:overflow-visible md:px-4 md:py-6 md:shadow-none">
          {navItems.map(({ label, path, Icon }) => {
            const active = path === "/dashboard"; // this screen is the Dashboard
            return (
              <button
                key={label}
                onClick={() => navigate(path)}
                className={
                  "flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold transition active:scale-95 md:rounded-xl md:py-3 " +
                  (active
                    ? "bg-white text-[#FF4B2B] shadow"
                    : "text-white hover:bg-white/20")
                }
              >
                <Icon />
                {label}
              </button>
            );
          })}
        </nav>

        {/* Main content */}
        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8">
          {/* Welcome banner */}
          <section className="rounded-2xl bg-gradient-to-r from-[#FF4B2B] to-[#FF8A00] p-6 text-white shadow-lg sm:p-8">
            <h1 className="text-2xl font-bold sm:text-3xl">
              Welcome back, {user.name}!
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/90 sm:text-base">
              Choose what you want to scan. True Scan AI checks text, images,
              audio and video for AI-generated or manipulated content.
            </p>
          </section>

          {/* Scan cards */}
          <h2 className="mt-8 text-lg font-bold text-[#333333]">Start a scan</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {scanCards.map(({ title, desc, path, Icon }) => (
              <div
                key={title}
                className="flex flex-col rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF1ED] text-[#FF4B2B]">
                  <Icon />
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#333333]">
                  {title}
                </h3>
                <p className="mt-1 flex-1 text-sm leading-6 text-[#6B6B6B]">
                  {desc}
                </p>
                <button
                  onClick={() => navigate(path)}
                  className="mt-5 rounded-full bg-[#FF4B2B] py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#E63E20] active:scale-95"
                >
                  Start Scan
                </button>
              </div>
            ))}
          </div>

          {/* Recent scans (empty state) */}
          <h2 className="mt-8 text-lg font-bold text-[#333333]">Recent scans</h2>
          <div className="mt-4 flex flex-col items-center rounded-2xl border-2 border-dashed border-[#FFC9BD] bg-white px-6 py-10 text-center">
            <p className="text-sm font-semibold text-[#333333]">No scans yet</p>
            <p className="mt-1 text-sm text-[#6B6B6B]">
              Your scan history will appear here after your first scan.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
