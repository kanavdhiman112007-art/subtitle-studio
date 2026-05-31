# Subtitle Studio

A web app that records your microphone or uploads an audio/video file, sends it to AssemblyAI, and gives you a `.srt` subtitle file for Premiere Pro.

## Setup

1. Install Node.js 18 or newer.
2. Open this folder in a terminal.
3. Install packages:

```bash
npm install
```

4. Create `.env` from `.env.example`:

```bash
copy .env.example .env
```

On Mac/Linux:

```bash
cp .env.example .env
```

5. Open `.env` and paste your key:

```env
ASSEMBLYAI_API_KEY=your_real_key_here
PORT=3000
```

6. Run the app:

```bash
npm start
```

7. Open:

```txt
http://localhost:3000
```

## How to use with Premiere Pro

1. Record voice or upload audio/video.
2. Pick language: English, Hindi, or Auto detect.
3. Click **Generate SRT**.
4. Download the `.srt` file.
5. In Premiere Pro, import the `.srt` file and drag it to your timeline.

## Good settings for reels/shorts

- Characters per caption: 32–45
- Use boost words for technical names like `Unreal Engine`, `BitLocker`, `AssemblyAI`, or your channel name.

## Important

Do not put your API key inside frontend JavaScript. This app keeps the key on the Node.js backend in `.env`.
