# TRUE AI SCAN — React starter

This project is the first React/Vite integration of the supplied Google Stitch **Audio AI Detection Workspace**.

## Run it in VS Code

1. Extract this folder.
2. Open the `true-ai-scan-react` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL Vite prints (usually http://localhost:5173).

## What is included

- Vite + React starter
- The supplied Stitch audio workspace HTML preserved at `src/stitch/audio-workspace.html`
- A React `App.jsx` that displays the design
- The supplied TRUE AI SCAN logo in `public/assets/`

## Important

The audio workspace currently contains illustrative/demo forensic values and interface controls. It is a frontend design, not a real audio deepfake detector. Real analysis needs to be connected to your Python API.

The supplied Stitch file is currently integrated as an HTML screen inside a React iframe to preserve its appearance and existing markup. Next, each exported screen can be converted into reusable React components and connected with React Router.
