## Context

This is a live stage demo for JFokus 2026. The presenter will show webcam input on screen while a physical Shelly smart bulb changes color in real-time to match the dominant color detected. The audience needs to see both the software visualization and the physical bulb responding.

**Constraints:**
- Must work reliably on conference WiFi/network
- Presenter laptop + external webcam + Shelly bulb on local network
- Audience viewing from distance—UI must be bold and readable
- Recovery from failures must be graceful and not break the demo flow

## Goals / Non-Goals

**Goals:**
- Capture webcam feed and extract dominant color in real-time (~10-15 fps processing)
- Send color to Shelly bulb with minimal latency (<500ms perceived)
- Provide clear visual feedback of current state (color, connection status)
- Handle hardware/network failures gracefully without crashing
- Clean, intentional UI visible from stage distance

**Non-Goals:**
- Multiple bulb support (single bulb is sufficient for demo)
- Persistent configuration or settings storage
- User authentication or multi-user scenarios
- Color history or recording features
- Mobile-responsive design (laptop demo only)

## Decisions

### Decision 1: Vanilla HTML/CSS/JavaScript (no framework)

**Choice:** Plain HTML, CSS, and vanilla JavaScript.

**Rationale:** 
- Zero build step = fewer things to fail on stage
- Runs directly from file or simple HTTP server
- No framework version conflicts or node_modules issues
- Easy to debug live if needed
- Demo is simple enough that a framework adds complexity without benefit

**Alternatives considered:**
- React/Vue: Overkill for single-page demo, adds build complexity
- Svelte: Nice DX but still requires build step

### Decision 2: Canvas-based color sampling

**Choice:** Draw video frame to hidden canvas, sample pixels at intervals, calculate average/dominant color.

**Rationale:**
- Canvas API is universally supported
- Can control sampling rate independently of video framerate
- Efficient: sample grid of pixels rather than every pixel
- No external dependencies

**Alternatives considered:**
- Web Workers for processing: Adds complexity, not needed for this scale
- Color quantization libraries: External dependency, overkill for demo

### Decision 3: Direct HTTP calls to Shelly REST API

**Choice:** Fetch API directly to Shelly device local IP.

**Rationale:**
- Shelly devices expose simple REST API on local network
- No cloud dependency = works offline at venue
- Single endpoint: `http://<ip>/color/0?red=R&green=G&blue=B`
- Can throttle requests to avoid overwhelming device

**Alternatives considered:**
- MQTT: More complex setup, requires broker
- Shelly Cloud API: Requires internet, adds latency and failure point

### Decision 4: Configurable bulb IP via URL parameter

**Choice:** Read Shelly IP from URL query param (e.g., `?bulb=192.168.1.100`).

**Rationale:**
- No hardcoded IPs in code
- Easy to change at venue without editing files
- Presenter can bookmark the URL with correct IP
- Falls back to demo mode if no IP provided

**Alternatives considered:**
- Config file: Requires editing files
- UI input field: Extra click during demo, clutters UI

### Decision 5: Throttled updates with visual smoothing

**Choice:** Send color updates to bulb at max 5Hz (every 200ms), but update UI at full processing rate.

**Rationale:**
- Bulb has physical limits on color change speed
- Too many requests can overwhelm device or cause flicker
- UI stays responsive while bulb updates are throttled
- 200ms interval feels responsive without network spam

## Risks / Trade-offs

**[Risk] Conference network blocks local device communication**
→ Mitigation: Test at venue beforehand; have mobile hotspot as backup network; demo mode shows color extraction working even if bulb unreachable.

**[Risk] Webcam permission denied or hardware missing**
→ Mitigation: Clear error state in UI; fallback to static color picker for manual demo if needed.

**[Risk] CORS blocks requests to Shelly device**
→ Mitigation: Shelly devices typically allow local requests; if issues arise, can run from same network or use browser with relaxed security for demo.

**[Risk] Bulb IP changes at venue**
→ Mitigation: IP via URL param makes reconfiguration trivial; can also set static IP on bulb beforehand.

**[Trade-off] No framework means manual DOM manipulation**
→ Acceptable: App is small, manual updates are straightforward and debuggable.

**[Trade-off] Sampling algorithm may not find "best" dominant color**
→ Acceptable: Perceptually close is fine for demo; perfect color science not required.
