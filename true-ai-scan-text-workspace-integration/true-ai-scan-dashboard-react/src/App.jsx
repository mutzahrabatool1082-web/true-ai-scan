import React, { useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom';

function HtmlWorkspace({ src, title }) {
  return <iframe className="workspace-frame" title={title} src={src} />;
}

function Dashboard() {
  const navigate = useNavigate();
  useEffect(() => {
    function receive(event) {
      if (event.data?.type === 'TRUE_AI_SCAN_ROUTE' && typeof event.data.path === 'string') navigate(event.data.path);
    }
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, [navigate]);
  return <HtmlWorkspace src="/dashboard.html" title="TRUE AI SCAN Dashboard" />;
}

function Placeholder({ title, detail }) {
  const location = useLocation();
  return <main className="placeholder">
    <div className="brand"><span className="pulse" /> TRUE AI SCAN</div>
    <p className="eyebrow">FORENSIC WORKSPACE</p><h1>{title}</h1><p>{detail}</p>
    <p className="route">Current route: <code>{location.pathname}</code></p>
    <Link className="back" to="/">← Back to Dashboard</Link>
  </main>;
}

export default function App() {
  return <Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/scan" element={<Placeholder title="Scan Workspace" detail="Choose a media type from the dashboard." />} />
    <Route path="/scan/image" element={<Placeholder title="Image AI Detection" detail="Your image workspace will be integrated next." />} />
    <Route path="/scan/video" element={<Placeholder title="Video Deepfake Detection" detail="Your video workspace will be integrated next." />} />
    <Route path="/scan/audio" element={<Placeholder title="Audio AI Detection" detail="Your audio workspace will be integrated next." />} />
    <Route path="/scan/text" element={<HtmlWorkspace src="/text-workspace.html" title="TRUE AI SCAN Text AI Detection" />} />
    <Route path="/history" element={<Placeholder title="Scan History" detail="Scan history UI and storage will be connected here." />} />
    <Route path="/account" element={<Placeholder title="Account" detail="Account settings and profile UI will be connected here." />} />
    <Route path="*" element={<Placeholder title="Page not found" detail="This route is not part of the current dashboard integration." />} />
  </Routes>;
}
