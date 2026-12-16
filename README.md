# 🎙️ Silent Voice

**Safe hand gesture communication for noisy industrial workplaces.**

Silent Voice turns hand gestures into text and spoken words in real time, using only a webcam and a web browser. In factories, workshops and other loud places, workers often can't hear each other. With Silent Voice they can show a simple hand sign to the camera, and the app reads the command out loud through the speakers or a Bluetooth headset.

---

## 📖 About

In noisy industrial environments, shouting is unreliable and can be unsafe. Silent Voice gives workers a hands-free, voice-free way to communicate important commands:

1. The webcam captures the worker's hand.
2. **Google MediaPipe Hands** finds 21 landmark points on the hand.
3. A rule-based recognizer works out which fingers are extended and matches the hand shape to a command.
4. The command is shown on screen and **spoken aloud** with the browser's Speech Synthesis API.

Everything runs **in the browser**. No video is uploaded to a server.

---

## ✨ Features

- 📷 **Real-time hand tracking** with the webcam, using MediaPipe Hands
- ✋ **5 predefined gesture commands** for common workplace needs
- 🔊 **Text-to-speech output** that plays on speakers or a Bluetooth headset
- 📊 **Live confidence score**: a command fires only at 80% confidence or higher
- 🕒 **Last command history**, saved in the browser's Local Storage
- 🔁 **Speak Again** button to repeat the last command
- ♻️ **Reset** button to clear the current detection and stop speech
- 🔒 **Privacy-friendly**: all processing happens on the device
- 💻 Clean, responsive UI built with Tailwind CSS

---

## 🤚 Supported Gestures

| Gesture | Hand Sign | Spoken Command |
|:-------:|-----------|----------------|
| 👍 | Thumb up, other fingers folded | **Start Machine** |
| ✋ | Open palm, all fingers extended | **Stop Machine** |
| ✌️ | Victory sign (index and middle fingers up) | **Need Assistance** |
| 👊 | Closed fist | **Emergency Stop** |
| ☝️ | Index finger up | **Material Required** |

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | [React 18](https://react.dev/) |
| Build tool | [Vite 5](https://vitejs.dev/) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) and PostCSS |
| Icons | [Lucide React](https://lucide.dev/) |
| Hand tracking | [Google MediaPipe Hands](https://developers.google.com/mediapipe) (loaded from a CDN) |
| Speech | Web Speech API (`SpeechSynthesis`) |
| Storage | Browser Local Storage |

---

## 📁 Project Structure

```
sv/
├── index.html                  # HTML entry point; loads fonts and MediaPipe scripts
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Main app: home screen, camera mode, state
    ├── index.css               # Tailwind and global styles
    ├── components/
    │   ├── Navbar.jsx
    │   ├── CameraCard.jsx      # Webcam feed and MediaPipe hand tracking
    │   ├── CommandCard.jsx     # Shows the detected command and confidence
    │   ├── HistoryCard.jsx     # Last command and the time it was detected
    │   ├── SupportedGestures.jsx
    │   └── Footer.jsx
    └── utils/
        ├── gestureRecognizer.js  # Rule-based gesture classification
        └── tts.js                # Text-to-speech helpers
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm
- A computer with a **webcam**
- A modern browser such as Chrome or Edge, with camera and speech support

### Installation

```bash
git clone https://github.com/poojamarcus/sv.git
cd sv
npm install
```

### Run in development

```bash
npm run dev
```

Then open the local address Vite prints (usually `http://localhost:5173`) and **allow camera access** when the browser asks.

### Build for production

```bash
npm run build
npm run preview
```

> **Note:** Browsers allow camera access only on `localhost` or over **HTTPS**. Deploy the app to an HTTPS host.

---

## 🧑‍🏭 How to Use

1. Open the app and click the button to start the camera.
2. Hold your hand clearly in front of the webcam, in good lighting.
3. Make one of the supported gestures and hold it steady.
4. When confidence reaches 80% or more, the command appears on screen and is spoken aloud.
5. Use **Speak Again** to repeat the last command, or **Reset** to clear it.

---

## ⚙️ How Gesture Recognition Works

`src/utils/gestureRecognizer.js` uses the 21 hand landmarks from MediaPipe:

- A finger counts as **extended** when its tip is farther from the wrist than its middle (PIP) joint.
- The **thumb** counts as extended when its tip is far from the base of the index finger.
- Each gesture gets a score out of 10 based on which fingers match its pattern.
- The best-scoring gesture is turned into a confidence percentage. Only a score of **80% or more** triggers a command.
- A command is spoken only when it **differs from the last one**, so the same command doesn't repeat endlessly.

---

## 🔮 Future Improvements

- Custom gestures that users can define
- Support for more languages in speech output
- Two-hand gestures
- Sending commands to machines or alert systems (IoT integration)
- Machine-learning-based gesture classification for higher accuracy

---

## 🤝 Contributing

Contributions are welcome:

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "Add my feature"`
4. Push the branch: `git push origin feature/my-feature`
5. Open a pull request.

---

## 👩‍💻 Author

**Pooja Marcus** · [GitHub @poojamarcus](https://github.com/poojamarcus)

---

⭐ If you find this project useful, please give it a star!
