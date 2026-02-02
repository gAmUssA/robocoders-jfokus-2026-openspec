## 1. Project Setup

- [x] 1.1 Create project directory structure (index.html, styles.css, app.js)
- [x] 1.2 Set up basic HTML skeleton with video, canvas, and UI containers
- [x] 1.3 Add base CSS with large, high-contrast styling for stage visibility

## 2. Webcam Capture

- [x] 2.1 Implement getUserMedia camera request with error handling
- [x] 2.2 Display live video stream in preview element
- [x] 2.3 Handle permission denial with clear error message
- [x] 2.4 Handle missing camera hardware gracefully
- [x] 2.5 Implement camera disconnect detection and recovery

## 3. Color Extraction

- [x] 3.1 Create hidden canvas for frame sampling
- [x] 3.2 Implement frame capture loop at 10-15 fps
- [x] 3.3 Implement grid-based pixel sampling algorithm
- [x] 3.4 Calculate average RGB from sampled pixels
- [x] 3.5 Emit color updates to downstream consumers

## 4. Shelly Integration

- [x] 4.1 Parse bulb IP from URL query parameter
- [x] 4.2 Implement demo mode when no IP provided
- [x] 4.3 Create HTTP request function for Shelly color API
- [x] 4.4 Implement request throttling (max 5Hz)
- [x] 4.5 Handle request failures and timeouts gracefully
- [x] 4.6 Track and update connection status

## 5. Visual Feedback UI

- [x] 5.1 Create large color swatch display (200x200px minimum)
- [x] 5.2 Display RGB values as text below swatch
- [x] 5.3 Add camera status indicator (connected/error states)
- [x] 5.4 Add bulb status indicator (connected/disconnected/demo mode)
- [x] 5.5 Style error states with red/warning colors
- [x] 5.6 Ensure all text is minimum 24px for stage visibility

## 6. Integration & Testing

- [x] 6.1 Wire up all components (camera → extraction → bulb + UI)
- [ ] 6.2 Test with real Shelly bulb on local network
- [ ] 6.3 Test graceful degradation (no camera, no bulb scenarios)
- [ ] 6.4 Test error recovery (disconnect/reconnect camera and bulb)
- [ ] 6.5 Verify UI visibility from distance
