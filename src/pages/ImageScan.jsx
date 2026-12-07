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
function CameraIcon({ className }) {
  return (
    <Svg className={className}>
      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <circle cx="12" cy="13" r="3.5" />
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
const MAX_SIZE_MB = 10;

const navItems = [
  { label: "Dashboard", path: "/dashboard", Icon: HomeIcon },
  { label: "Text", path: "/text-workspace", Icon: TextIcon },
  { label: "Image", path: "/image-workspace", Icon: ImageIcon },
  { label: "Audio", path: "/audio-workspace", Icon: AudioIcon },
  { label: "Video", path: "/video-workspace", Icon: VideoIcon },
];

/* ---------- Result texts (split into short pieces) ---------- */
const DEMO_REASON =
  "The analysis detected unnatural skin texture, " +
  "inconsistent lighting and shadows, and pixel-level " +
  "artifacts around the edges of the face, which strongly " +
  "suggest the image was generated or manipulated by AI.";

const ADVICE_FAKE =
  "We strongly advise against using this image " +
  "for verification purposes.";

const ADVICE_REAL =
  "This image appears safe to use, but always " +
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
      "% confidence that this image is a deepfake or was " +
      "generated/manipulated using AI technology. This " +
      "classification is based on several factors, including:"
    );
  }
  return (
    "Our analysis found no signs of AI generation or " +
    "manipulation, with " +
    confidence +
    "% confidence that this image is authentic. This is " +
    "based on several factors, including:"
  );
}

/**
 * Connects to your backend.
 * Set VITE_API_URL in a .env file (example: VITE_API_URL=http://localhost:8000)
 * Your API should accept POST /api/analyze/image with form-data field "file"
 * and return JSON like:
 * { "isFake": true, "confidence": 91.2, "reason": "...", "classification": "Deepfake / AI Generated" }
 *
 * Without VITE_API_URL it returns a DEMO result so you can test the screen.
 */
/** @param {File} file */
async function analyzeImage(file) {
  const env = /** @type {any} */ (import.meta).env;
  const apiUrl = env ? env.VITE_API_URL : "";

  if (!apiUrl) {
    await new Promise((r) => setTimeout(r, 1800));
    return {
      demo: true,
      isFake: true,
      confidence: 91.2,
      classification: "Deepfake / AI Generated",
      reason: DEMO_REASON,
    };
  }

  const body = new FormData();
  body.append("file", file);
  const res = await fetch(apiUrl + "/api/analyze/image", {
    method: "POST",
    body: body,
  });
  if (!res.ok) throw new Error("Server error");
  return res.json();
}

export default function ImageScan() {
  const navigate = useNavigate();

  const fileInputRef = useRef(/** @type {HTMLInputElement | null} */ (null));
  const liveVideoRef = useRef(/** @type {HTMLVideoElement | null} */ (null));
  const streamRef = useRef(/** @type {MediaStream | null} */ (null));

  const [menuOpen, setMenuOpen] = useState(false);
  const [file, setFile] = useState(/** @type {File | null} */ (null));
  const [previewUrl, setPreviewUrl] = useState("");
  const [cameraOn, setCameraOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(/** @type {any} */ (null));
  const [error, setError] = useState("");

  // TODO: replace with the real logged-in user
  const user = { name: "User", email: "user@example.com" };

  /* ----- helpers ----- */
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
    }
    streamRef.current = null;
    setCameraOn(false);
  };

  /** @param {File | null} f */
  const setNewFile = (f) => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(f);
    setPreviewUrl(f ? URL.createObjectURL(f) : "");
    setResult(null);
    setError("");
  };

  // Attach the live camera stream to the <video> once it is on screen
  useEffect(() => {
    if (cameraOn && liveVideoRef.current && streamRef.current) {
      liveVideoRef.current.srcObject = streamRef.current;
    }
  }, [cameraOn]);

  // Clean up the camera when leaving the page
  useEffect(() => {
    return () => {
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
    if (!f.type.startsWith("image/")) {
      setError("Please choose an image file (JPG, PNG or WEBP).");
      return;
    }
    if (f.size > MAX_SIZE_MB * 1024 * 1024) {
      setError("File is too large. Maximum size is " + MAX_SIZE_MB + " MB.");
      return;
    }
    stopCamera();
    setNewFile(f);
    // allow choosing the same file again
    e.target.value = "";
  };

  /* ----- camera ----- */
  const openCamera = async () => {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOn(true);
    } catch {
      setError("Could not access the camera. Please allow camera permission.");
    }
  };

  const capturePhoto = () => {
    const video = liveVideoRef.current;
    if (!video || !video.videoWidth) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setError("Could not capture the photo. Please try again.");
          return;
        }
        const photo = new File([blob], "camera-photo.jpg", {
          type: "image/jpeg",
        });
        stopCamera();
        setNewFile(photo);
      },
      "image/jpeg",
      0.92
    );
  };

  /* ----- scan ----- */
  const handleScan = async () => {
    if (!file) return;
    setLoading(true);
    setResult(null);
    setError("");
    try {
      const data = await analyzeImage(file);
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
            const active = path === "/image-workspace";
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
          {/* ===== Upload or Capture Image ===== */}
          <section className="rounded-2xl border border-white/10 bg-[#3B546D] p-6 shadow-lg">
            <h2 className="flex items-center gap-3 text-xl font-bold">
              <ImageIcon className="h-6 w-6 text-[#2DB35D]" />
              Upload or Capture Image
            </h2>

            <p className="mt-6 text-sm font-semibold">Upload Image File</p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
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
                {file ? file.name : "Click to choose an image file"}
              </span>
              <span className="mt-1 text-xs text-white/60">
                JPG, PNG, or WEBP (Max {MAX_SIZE_MB} MB)
              </span>
            </button>

            {/* Live camera */}
            {cameraOn && (
              <div className="mt-6 rounded-xl bg-[#2B4055] p-2">
                <video
                  ref={liveVideoRef}
                  autoPlay
                  muted
                  playsInline
                  className="aspect-video w-full rounded-lg bg-black object-cover"
                />
              </div>
            )}

            {/* Preview */}
            {!cameraOn && previewUrl && (
              <div className="mt-6 rounded-xl bg-[#2B4055] p-2">
                <img
                  src={previewUrl}
                  alt="Selected preview"
                  className="max-h-96 w-full rounded-lg bg-black object-contain"
                />
              </div>
            )}

            {/* Camera controls */}
            <p className="mt-6 text-center text-sm font-semibold">
              Or Capture with Camera
            </p>
            <div className="mt-3 flex justify-center gap-3">
              {!cameraOn && (
                <button
                  onClick={openCamera}
                  className="flex items-center gap-2 rounded-xl bg-[#4A6580] px-6 py-3 text-sm font-bold transition hover:bg-[#587792] active:scale-95"
                >
                  <CameraIcon />
                  Open Camera
                </button>
              )}
              {cameraOn && (
                <>
                  <button
                    onClick={capturePhoto}
                    className="flex items-center gap-2 rounded-xl bg-[#2DB35D] px-6 py-3 text-sm font-bold transition hover:bg-[#26994F] active:scale-95"
                  >
                    <CameraIcon />
                    Capture Photo
                  </button>
                  <button
                    onClick={stopCamera}
                    className="rounded-xl bg-[#4A6580] px-6 py-3 text-sm font-bold transition hover:bg-[#587792] active:scale-95"
                  >
                    Close
                  </button>
                </>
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
              disabled={!file || loading || cameraOn}
              className="mt-6 w-full rounded-xl bg-[#2DB35D] py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#26994F] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? "Scanning..." : "Scan Image"}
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
                  Upload or capture an image, then press Scan Image to see the
                  result here.
                </p>
              </div>
            )}

            {/* Loading */}
            {loading && (
              <div className="mt-6 flex flex-col items-center rounded-xl border border-white/10 bg-[#46607A] px-6 py-12 text-center">
                <span className="h-10 w-10 animate-spin rounded-full border-4 border-white/20 border-t-[#2DB35D]" />
                <p className="mt-4 text-sm font-semibold">Analyzing image...</p>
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
                        ? "Deepfake / AI Detected:"
                        : "Authentic Image:"}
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
                    (isFake ? "Deepfake / AI Generated" : "Authentic / Real")}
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
                  Scan Another Image
                </button>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
