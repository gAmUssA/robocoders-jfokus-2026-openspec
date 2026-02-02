## Why

Live demo for JFokus 2026: showcase real-time IoT integration by capturing the dominant color from a webcam feed and instantly reflecting it on a Shelly smart bulb. The audience sees the color change on screen and on physical hardware simultaneously—an engaging, tangible demonstration of IoT connectivity.

## What Changes

- New web application that captures webcam video feed
- Real-time dominant color extraction from video frames
- Integration with Shelly IoT bulb API to set RGB colors
- Visual feedback UI showing captured color and bulb status
- Graceful handling when webcam or bulb is unavailable

## Capabilities

### New Capabilities

- `webcam-capture`: Access device camera, capture video frames, handle permission denial and missing hardware gracefully
- `color-extraction`: Analyze video frames to determine dominant color using efficient sampling algorithm
- `shelly-integration`: Communicate with Shelly bulb REST API to set RGB color values in real-time
- `visual-feedback`: Display current color, connection status, and preview—audience-visible UI for stage demo

### Modified Capabilities

<!-- None - this is a new project -->

## Impact

- **New codebase**: Web application (HTML/CSS/JS or framework TBD in design)
- **External dependencies**: Shelly bulb on local network, webcam hardware
- **Network**: HTTP calls to Shelly device REST API
- **Browser APIs**: getUserMedia for webcam access, Canvas for frame analysis
