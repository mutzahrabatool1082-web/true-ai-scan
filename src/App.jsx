import { Routes, Route } from "react-router-dom";
import SplashScreen from "./pages/SplashScreen";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import VideoScan from "./pages/VideoScan";
import TextScan from "./pages/TextScan";
import ImageScan from "./pages/ImageScan";
import AudioScan from "./pages/AudioScan";

// Temporary placeholder, replaced as we convert each screen
const Placeholder = ({ name }) => (
  <div className="flex min-h-screen items-center justify-center text-xl font-bold">
    {name} (coming soon)
  </div>
);

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/video-workspace" element={<VideoScan />} />
      <Route path="/video-result" element={<VideoScan />} />
      <Route path="/text-workspace" element={<TextScan />} />
      <Route path="/text-result" element={<TextScan />} />
      <Route path="/image-workspace" element={<ImageScan />} />
      <Route path="/image-result" element={<ImageScan />} />
      <Route path="/audio-workspace" element={<AudioScan />} />
      <Route path="/audio-result" element={<AudioScan />} />
      <Route path="/history" element={<Placeholder name="History" />} />
    </Routes>
  );
}