# Masthishq Frontend

React frontend for **Masthishq**, a multimodal memory assistant for people with Alzheimer's and dementia. It won 1st place at the Convolve 4.0 Pan-IIT Hackathon. The backend and models are in [krishk2/Masthishq](https://github.com/krishk2/Masthishq).

**Live:** https://masthishq-frontend.onrender.com/

## What's here

- **Patient view:** camera recognition of enrolled people and objects (`CameraView`), voice and text chat answered from the patient's own memories (`ChatInterface`), memory quizzes, and an animated 3D avatar (react-three-fiber).
- **Caregiver dashboard:** enroll people and objects, onboard patients, and send push reminders.
- **On-device AI in the browser** (`src/services/`): Whisper and Moonshine speech-to-text, Silero VAD, and Florence-2 and SmolVLM vision, so audio and images can be processed without leaving the device.

## Stack

React, Vite, three.js (react-three-fiber, drei), Framer Motion, Recharts, Axios.

## Run locally

```bash
npm install
echo "VITE_API_BASE=http://localhost:8000" > .env   # backend URL
npm run dev
```
