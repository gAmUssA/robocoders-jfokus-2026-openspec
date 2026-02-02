# Shelly IoT Color Picker

Capture dominant color from webcam and send to Shelly IoT bulb in real-time.

**Live demo for JFokus 2026** — showcases real-time IoT integration where the audience sees color changes on screen and on physical hardware simultaneously.

## Quick Start

```bash
# Start the server
cd src && bun serve.ts

# Open in browser
open http://localhost:3000
```

## Usage

### Demo Mode (no bulb)
```
http://localhost:3000
```
Shows webcam feed and color extraction working, but doesn't send to any bulb.

### With Shelly Bulb
```
http://localhost:3000?bulb=192.168.1.100
```
Replace `192.168.1.100` with your Shelly bulb's IP address.

### With Simulator
```
http://localhost:3000?bulb=localhost:8080
```
Connects to a local Shelly simulator running on port 8080.

## Features

- 📷 **Webcam capture** with graceful error handling
- 🎨 **Real-time color extraction** using canvas pixel sampling (~12 fps)
- 💡 **Shelly bulb integration** via REST API (throttled to 5Hz)
- 🖥️ **Stage-visible UI** with large fonts and high contrast
- 🛡️ **Graceful degradation** when hardware is unavailable

## Architecture

```
┌─────────────┐     ┌──────────────────┐     ┌─────────────┐
│   Webcam    │────▶│  Color Extractor │────▶│   Shelly    │
│  (Camera)   │     │  (Canvas + Grid) │     │    Bulb     │
└─────────────┘     └──────────────────┘     └─────────────┘
                            │
                            ▼
                    ┌──────────────────┐
                    │    UI Display    │
                    │ (Swatch + Status)│
                    └──────────────────┘
```

## Tech Stack

- **Vanilla HTML/CSS/JS** — No build step, runs directly
- **Bun** — Fast local server
- **Canvas API** — Frame capture and pixel sampling
- **Fetch API** — HTTP requests to Shelly REST API

## Design Principles

- **Demo-first**: Reliability > features
- **Visual feedback**: Audience must see what's happening
- **Graceful degradation**: Handle missing hardware without crashing
- **No AI slop**: Clean, intentional UI design

## Project Structure

```
src/
├── index.html    # Main HTML with UI structure
├── styles.css    # Stage-visible styling
├── app.js        # Application logic
└── serve.ts      # Bun server
```

## Configuration

The app reads configuration from URL query parameters:

| Parameter | Description | Example |
|-----------|-------------|---------|
| `bulb` | Shelly bulb IP/host | `192.168.1.100` or `localhost:8080` |

## License

MIT
