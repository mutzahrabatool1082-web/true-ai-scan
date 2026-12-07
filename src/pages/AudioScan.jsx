import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

/* ---------- Icons ---------- */
const iconClass = "h-5 w-5 shrink-0";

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
      className={className || iconClass}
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

/** @param {{ className?: string }} props */
function MicIcon({ className }) {
  return (
    <Svg className={className}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v3" />
    </Svg>
  );
}

function UploadCloudIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-14 w-14">
      <path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z" />
    </svg>
  );
}

/* ---------- Config ---------- */
const MAX_SIZE_MB = 25;

const navItems = [
  { label: "Dashboard", path: "/dashboard", Icon: HomeIcon },
  { label: "Text", path: "/text-workspace", Icon: TextIcon },
  { label: "Image", path: "/image-workspace", Icon: ImageIcon },
  { label: "Audio", path: "/audio-workspace", Icon: AudioIcon },
  { label: "Video", path: "/video-workspace", Icon: VideoIcon },
];

/* ---------- Result texts (split into short pieces) ---------- */
const DEMO_REASON =
  "The analysis detected unnaturally smooth pitch transitions, " +
  "missing breathing sounds and a flat background noise profile, " +
  "which strongly suggest the voice was cloned or generated " +
  "by an AI speech model.";

const ADVICE_FAKE =
  "We strongly advise against using this audio " +
  "for verification purposes.";

const ADVICE_REAL =
  "This audio appears safe to use, but always " +
  "verify important content from multiple sources.";

/**
 * @param {boolean} isFake
 * @param {number} confidence
 */
function getSummary(isFake, confidence) {
  if (isFake) {
    return (
      "Our analysis determined there is a " +
      confidence +
      "% confidence that this audio is a cloned or synthetic " +
      "voice generated/manipulated using AI technology. This " +
      "classification is based on several factors, including:"
    );
  }
  return (
    "Our analysis found no signs of AI generation or " +
    "manipulation, with " +
    confidence +
    "% confidence that this audio is authentic. This is " +
    "based on several factors, including:"
  );
}

/** @param {number} total */
function formatTime(total) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

/**
 * Connects to your backend.
 * Set VITE_API_URL in a .env file (example: VITE_API_URL=http://localhost:8000)
 * Your API should accept POST /api/analyze/audio with form-data field "file"
 * and return JSON like:
 * { "isFake": true, "confidence": 88.7, "reason": "...", "classification": "AI-Cloned / Synthetic Voice" }
 *
 * Without VITE_API_URL it returns a DEMO result so you can test the screen.
 */
/** @param {File} file */
async function analyzeAudio(file) {
  const env = /** @type {any} */ (import.meta).env;
  const apiUrl = env ? env.VITE_API_URL : "";

  if (!apiUrl) {
    await new Promise((r) => setTimeout(r, 1800));
    return {
      demo: true,
      isFake: true,
      confidence: 88.7,
      classification: "AI-Cloned / Synthetic Voice",
      reason: DEMO_REASON,
    };
  }

  const body = new FormData();
  body.append("file", file);
  const res = await fetch(apiUrl + "/api/analyze/audio", {
    method: "POST",
    body: body,
  });
  if (!res.ok) throw new Error("Server error");
  return res.json();
}

export default function AudioScan() {
  const navigate = useNavigate();

  const fileInputRef = useRef(/** @type {HTMLInputElement | null} */ (null));
  const streamRef = useRef(/** @type {MediaStream | null} */ (null));
  const recorderRef = useRef(/** @type {MediaRecorder | null} */ (null));
  const chunksRef = useRef(/** @type {Blob[]} */ ([]));
  const timerRef = useRef(
    /** @type {ReturnType<typeof setInterval> | null} */ (null)
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [file, setFile] = useState(/** @type {File | null} */ (null));
  const [previewUrl, setPreviewUrl] = useState("");
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(/** @type {any} */ (null));
  const [error, setError] = useState("");

  // TODO: replace with the real logged-in user
  const user = { name: "User", email: "user@example.com" };

  /* ----- helpers ----- */
  const stopMic = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
    }
    streamRef.current = null;
    setRecording(false);
  };

  /** @param {File | null} f */
  const setNewFile = (f) => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(f);
    setPreviewUrl(f ? URL.createObjectURL(f) : "");
    setResult(null);
    setError("");
  };

  // Clean up the microphone when leaving the page
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  /* ----- upload ----- */
  /** @param {any} e */
  const handleFileChange = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const looksLikeAudio =
      f.type.startsWith("audio/") ||
      /\.(mp3|wav|m4a|ogg|webm)$/i.test(f.name);
    if (!looksLikeAudio) {
      setError("Please choose an audio file (MP3, WAV, M4A, OGG or WEBM).");
      return;
    }
    if (f.size > MAX_SIZE_MB * 1024 * 1024) {
      setError("File is too large. Maximum size is " + MAX_SIZE_MB + " MB.");
      return;
    }
    stopMic();
    setNewFile(f);
    // allow choosing the same file again
    e.target.value = "";
  };

  /* ----- microphone ----- */
  const startRecording = async () => {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });
      streamRef.current = stream;
      chunksRef.current = [];

      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const recorded = new File([blob], "mic-recording.webm", {
          type: "audio/webm",
        });
        stopMic();
        setNewFile(recorded);
      };
      recorder.start();
      recorderRef.current = recorder;

      setSeconds(0);
      timerRef.current = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
      setRecording(true);
    } catch {
      stopMic();
      setError(
        "Could not access the microphone. Please allow microphone permission."
      );
    }
  };

  const stopRecording = () => {
    if (recorderRef.current) recorderRef.current.stop();
  };

  /* ----- scan ----- */
  const handleScan = async () => {
    if (!file) return;
    setLoading(true);
    setResult(null);
    setError("");
    try {
      const data = await analyzeAudio(file);
      setResult(data);
    } catch {
      setError("Scan failed. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const isFake = result ? result.isFake : false;
  const accent = isFake ? "#E8453C" : "#2DB35D";

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#32495F] text-white">
      {/* ---------- Header ---------- */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-[#2B4055] px-4 sm:px-6">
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
          <span className="hidden text-xl font-bold sm:block">TrueScan AI</span>
        </button>

        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Profile menu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF4B2B] text-lg font-bold text-white shadow transition hover:scale-105 active:scale-95"
          >
            {user.name.charAt(0).toUpperCase()}
          </button>
          {menuOpen && (
            <>
              <button
                className="fixed inset-0 z-40 cursor-default"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              />
              <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl bg-white text-[#333333] shadow-2xl">
                <div className="border-b border-[#EEEEEE] px-4 py-3">
                  <p className="text-sm font-bold">{user.name}</p>
                  <p className="truncate text-xs text-[#6B6B6B]">
                    {user.email}
                  </p>
                </div>
                <button
                  onClick={() => navigate("/history")}
                  className="w-full px-4 py-3 text-left text-sm font-semibold hover:bg-[#FFF1ED]"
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

      <div className="flex flex-1 flex-col md:flex-row">
        {/* ---------- Tabs: top on mobile, left on desktop ---------- */}
        <nav className="sticky top-16 z-20 flex gap-2 overflow-x-auto border-b border-white/10 bg-[#2B4055] px-3 py-3 md:static md:w-56 md:shrink-0 md:flex-col md:overflow-visible md:border-b-0 md:border-r md:px-4 md:py-6">
          {navItems.map(({ label, path, Icon }) => {
            const active = path === "/audio-workspace";
            return (
              <button
                key={label}
                onClick={() => navigate(path)}
                className={
                  "flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold transition active:scale-95 md:rounded-xl md:py-3 " +
                  (active
                    ? "bg-[#FF4B2B] text-white shadow"
                    : "text-white/80 hover:bg-white/10 hover:text-white")
                }
              >
                <Icon />
                {label}
              </button>
            );
          })}
        </nav>

        {/* ---------- Content ---------- */}
        <main className="grid flex-1 grid-cols-1 content-start gap-6 px-4 py-6 sm:px-8 sm:py-8 xl:grid-cols-[1.2fr_1fr]">
          {/* ===== Upload or Record Audio ===== */}
          <section className="rounded-2xl border border-white/10 bg-[#3B546D] p-6 shadow-lg">
            <h2 className="flex items-center gap-3 text-xl font-bold">
              <AudioIcon className="h-6 w-6 text-[#2DB35D]" />
              Upload or Record Audio
            </h2>

            <p className="mt-6 text-sm font-semibold">Upload Audio File</p>

            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*,.mp3,.wav,.m4a,.ogg,.webm"
              onChange={handleFileChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => {
                if (fileInputRef.current) fileInputRef.current.click();
              }}
              className="mt-2 flex w-full flex-col items-center rounded-lg border-2 border-dashed border-white/25 bg-[#46607A] px-4 py-8 text-center transition hover:border-[#2DB35D]"
            >
              <span className="text-[#2DB35D]">
                <UploadCloudIcon />
              </span>
              <span className="mt-2 break-all text-sm font-bold">
                {file ? file.name : "Click to choose an audio file"}
              </span>
              <span className="mt-1 text-xs text-white/60">
                MP3, WAV, M4A, OGG, or WEBM (Max {MAX_SIZE_MB} MB)
              </span>
            </button>

            {/* Live recording indicator */}
            {recording && (
              <div className="mt-6 flex flex-col items-center rounded-xl bg-[#2B4055] px-4 py-6">
                <span className="flex h-16 w-16 animate-pulse items-center justify-center rounded-full bg-[#E8453C]">
                  <MicIcon className="h-8 w-8" />
                </span>
                <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#E8453C]">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#E8453C]" />
                  Recording... {formatTime(seconds)}
                </p>
              </div>
            )}

            {/* Preview player */}
            {!recording && previewUrl && (
              <div className="mt-6 rounded-xl bg-[#2B4055] p-3">
                <audio
                  key={previewUrl}
                  src={previewUrl}
                  controls
                  className="w-full"
                />
              </div>
            )}

            {/* Microphone controls */}
            <p className="mt-6 text-center text-sm font-semibold">
              Or Record with Microphone
            </p>
            <div className="mt-3 flex justify-center gap-3">
              {!recording && (
                <button
                  onClick={startRecording}
                  className="flex items-center gap-2 rounded-xl bg-[#4A6580] px-6 py-3 text-sm font-bold transition hover:bg-[#587792] active:scale-95"
                >
                  <MicIcon />
                  Start Recording
                </button>
              )}
              {recording && (
                <button
                  onClick={stopRecording}
                  className="rounded-xl bg-[#E8453C] px-6 py-3 text-sm font-bold transition hover:bg-[#D13A32] active:scale-95"
                >
                  Stop Recording
                </button>
              )}
            </div>

            {error && (
              <p className="mt-4 text-center text-sm font-semibold text-[#FF8A80]">
                {error}
              </p>
            )}

            {/* Scan button */}
            <button
              onClick={handleScan}
              disabled={!file || loading || recording}
              className="mt-6 w-full rounded-xl bg-[#2DB35D] py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#26994F] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? "Scanning..." : "Scan Audio"}
            </button>
          </section>

          {/* ===== Analysis Results ===== */}
          <section className="rounded-2xl border border-white/10 bg-[#3B546D] p-6 shadow-lg">
            <h2 className="flex items-center gap-3 text-xl font-bold">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="h-6 w-6 text-[#2DB35D]"
              >
                <path d="M4 4v16M4 6h12M4 12h8M4 18h16" />
              </svg>
              Analysis Results
            </h2>

            {/* Empty state */}
            {!loading && !result && (
              <div className="mt-6 flex flex-col items-center rounded-xl border border-white/10 bg-[#46607A] px-6 py-12 text-center">
                <p className="text-sm font-semibold">No scan yet</p>
                <p className="mt-1 text-sm text-white/60">
                  Upload or record audio, then press Scan Audio to see the
                  result here.
                </p>
              </div>
            )}

            {/* Loading */}
            {loading && (
              <div className="mt-6 flex flex-col items-center rounded-xl border border-white/10 bg-[#46607A] px-6 py-12 text-center">
                <span className="h-10 w-10 animate-spin rounded-full border-4 border-white/20 border-t-[#2DB35D]" />
                <p className="mt-4 text-sm font-semibold">Analyzing audio...</p>
                <p className="mt-1 text-sm text-white/60">
                  This usually takes a few seconds.
                </p>
              </div>
            )}

            {/* Result */}
            {result && !loading && (
              <div className="mt-6">
                <div className="rounded-xl border border-white/10 bg-[#46607A] p-5">
                  <p className="text-base leading-8">
                    <span className="font-bold" style={{ color: accent }}>
                      {isFake
                        ? "Synthetic Voice / AI Detected:"
                        : "Authentic Audio:"}
                    </span>{" "}
                    {getSummary(isFake, result.confidence)}
                  </p>

                  <div className="mt-4 rounded-lg border border-white/15 bg-[#566F89] p-4 text-sm leading-6 text-white/80">
                    {result.reason}
                  </div>

                  <p className="mt-4 text-base leading-8">
                    {isFake ? ADVICE_FAKE : ADVICE_REAL}
                  </p>
                </div>

                {/* Confidence score */}
                <h3 className="mt-6 flex items-center gap-2 text-sm font-bold">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M3 3v18h18" />
                    <path d="M7 15l4-4 3 3 5-6" />
                  </svg>
                  Confidence Score
                </h3>
                <div className="mt-2 flex items-center gap-3">
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: Math.min(result.confidence, 100) + "%",
                        backgroundColor: accent,
                      }}
                    />
                  </div>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: accent }}
                  >
                    {result.confidence}%
                  </span>
                </div>

                {/* Classification */}
                <h3 className="mt-6 flex items-center gap-2 text-sm font-bold">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M20 12l-8 8-9-9V3h8l9 9z" />
                    <circle cx="7.5" cy="7.5" r="1.5" />
                  </svg>
                  Classification
                </h3>
                <span
                  className="mt-2 inline-block rounded-md border px-4 py-1.5 text-sm font-semibold"
                  style={{
                    color: accent,
                    borderColor: accent,
                    backgroundColor: accent + "22",
                  }}
                >
                  {result.classification ||
                    (isFake
                      ? "AI-Cloned / Synthetic Voice"
                      : "Authentic / Real")}
                </span>

                {result.demo && (
                  <p className="mt-4 text-xs text-white/50">
                    Demo result. Connect your API to get real scans.
                  </p>
                )}

                <button
                  onClick={() => setNewFile(null)}
                  className="mt-6 w-full rounded-xl bg-[#4A6580] py-3 text-sm font-bold transition hover:bg-[#587792] active:scale-[0.99]"
                >
                  Scan Another Audio
                </button>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
