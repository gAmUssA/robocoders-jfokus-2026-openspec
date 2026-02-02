/**
 * Shelly IoT Color Picker
 * Captures dominant color from webcam and sends to Shelly bulb
 */

// =============================================================================
// Configuration
// =============================================================================

const CONFIG = {
    SAMPLE_INTERVAL_MS: 80,      // ~12 fps for color sampling
    BULB_THROTTLE_MS: 200,       // Max 5 requests/sec to bulb
    REQUEST_TIMEOUT_MS: 2000,    // Timeout for bulb requests
    SAMPLE_GRID_SIZE: 10,        // Sample 10x10 grid of pixels
};

// =============================================================================
// State
// =============================================================================

const state = {
    bulbIp: null,
    bulbBaseUrl: null,
    isDemoMode: true,
    cameraStream: null,
    isRunning: false,
    lastBulbUpdate: 0,
    currentColor: { r: 128, g: 128, b: 128 },
    bulbConnected: false,
    consecutiveFailures: 0,
};

// =============================================================================
// DOM Elements
// =============================================================================

const elements = {
    video: null,
    canvas: null,
    ctx: null,
    colorSwatch: null,
    redValue: null,
    greenValue: null,
    blueValue: null,
    cameraStatus: null,
    bulbStatus: null,
    errorDisplay: null,
};

// =============================================================================
// Initialization
// =============================================================================

function init() {
    // Cache DOM elements
    elements.video = document.getElementById('video');
    elements.canvas = document.getElementById('sampling-canvas');
    elements.ctx = elements.canvas.getContext('2d', { willReadFrequently: true });
    elements.colorSwatch = document.getElementById('color-swatch');
    elements.redValue = document.getElementById('red-value');
    elements.greenValue = document.getElementById('green-value');
    elements.blueValue = document.getElementById('blue-value');
    elements.cameraStatus = document.getElementById('camera-status');
    elements.bulbStatus = document.getElementById('bulb-status');
    elements.errorDisplay = document.getElementById('error-display');

    // Parse bulb IP from URL
    parseBulbConfig();

    // Start camera
    initCamera();
}

// =============================================================================
// Bulb Configuration (Task 4.1, 4.2)
// =============================================================================

function parseBulbConfig() {
    const params = new URLSearchParams(window.location.search);
    const bulbParam = params.get('bulb');

    if (bulbParam) {
        // Support both "192.168.1.100" and "http://localhost:8080" formats
        if (bulbParam.startsWith('http://') || bulbParam.startsWith('https://')) {
            state.bulbBaseUrl = bulbParam.replace(/\/$/, ''); // Remove trailing slash
        } else {
            state.bulbBaseUrl = `http://${bulbParam}`;
        }
        state.bulbIp = bulbParam; // Keep original for display
        state.isDemoMode = false;
        updateBulbStatus('connecting');
    } else {
        state.isDemoMode = true;
        updateBulbStatus('demo');
    }
}

// =============================================================================
// Camera Functions (Task 2.1 - 2.5)
// =============================================================================

async function initCamera() {
    updateCameraStatus('initializing');

    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' },
            audio: false
        });

        state.cameraStream = stream;
        elements.video.srcObject = stream;

        // Wait for video to be ready
        elements.video.onloadedmetadata = () => {
            // Set canvas size to match video
            elements.canvas.width = elements.video.videoWidth;
            elements.canvas.height = elements.video.videoHeight;

            updateCameraStatus('connected');
            startColorSampling();
        };

        // Handle camera disconnect
        stream.getVideoTracks()[0].onended = () => {
            handleCameraDisconnect();
        };

    } catch (error) {
        handleCameraError(error);
    }
}

function handleCameraError(error) {
    console.error('Camera error:', error);
    state.isRunning = false;

    if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
        updateCameraStatus('denied');
        showError('Camera access denied. Please allow camera access and refresh.');
    } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
        updateCameraStatus('not-found');
        showError('No camera found. Please connect a camera and refresh.');
    } else {
        updateCameraStatus('error');
        showError(`Camera error: ${error.message}`);
    }
}

function handleCameraDisconnect() {
    state.isRunning = false;
    state.cameraStream = null;
    updateCameraStatus('disconnected');
    showError('Camera disconnected. Reconnect and refresh to continue.');
}

function updateCameraStatus(status) {
    const statusEl = elements.cameraStatus;
    const textEl = statusEl.querySelector('.status-text');

    statusEl.className = 'status-indicator';

    switch (status) {
        case 'initializing':
            textEl.textContent = 'Camera: Initializing...';
            break;
        case 'connected':
            statusEl.classList.add('connected');
            textEl.textContent = 'Camera: Connected';
            break;
        case 'denied':
            statusEl.classList.add('error');
            textEl.textContent = 'Camera: Access Denied';
            break;
        case 'not-found':
            statusEl.classList.add('error');
            textEl.textContent = 'Camera: Not Found';
            break;
        case 'disconnected':
            statusEl.classList.add('error');
            textEl.textContent = 'Camera: Disconnected';
            break;
        case 'error':
            statusEl.classList.add('error');
            textEl.textContent = 'Camera: Error';
            break;
    }
}

// =============================================================================
// Color Extraction (Task 3.1 - 3.5)
// =============================================================================

function startColorSampling() {
    state.isRunning = true;
    sampleFrame();
}

function sampleFrame() {
    if (!state.isRunning) return;

    // Draw current video frame to canvas
    elements.ctx.drawImage(
        elements.video,
        0, 0,
        elements.canvas.width,
        elements.canvas.height
    );

    // Extract dominant color
    const color = extractDominantColor();

    // Update state and UI
    state.currentColor = color;
    updateColorDisplay(color);

    // Send to bulb (throttled)
    sendColorToBulb(color);

    // Schedule next sample
    setTimeout(sampleFrame, CONFIG.SAMPLE_INTERVAL_MS);
}

function extractDominantColor() {
    const width = elements.canvas.width;
    const height = elements.canvas.height;
    const gridSize = CONFIG.SAMPLE_GRID_SIZE;

    const stepX = Math.floor(width / gridSize);
    const stepY = Math.floor(height / gridSize);

    let totalR = 0, totalG = 0, totalB = 0;
    let sampleCount = 0;

    // Sample pixels in a grid pattern
    for (let x = stepX / 2; x < width; x += stepX) {
        for (let y = stepY / 2; y < height; y += stepY) {
            const pixel = elements.ctx.getImageData(Math.floor(x), Math.floor(y), 1, 1).data;
            totalR += pixel[0];
            totalG += pixel[1];
            totalB += pixel[2];
            sampleCount++;
        }
    }

    return {
        r: Math.round(totalR / sampleCount),
        g: Math.round(totalG / sampleCount),
        b: Math.round(totalB / sampleCount)
    };
}

// =============================================================================
// UI Updates (Task 5.1 - 5.6)
// =============================================================================

function updateColorDisplay(color) {
    // Update swatch background
    elements.colorSwatch.style.backgroundColor = `rgb(${color.r}, ${color.g}, ${color.b})`;

    // Update RGB values
    elements.redValue.textContent = color.r;
    elements.greenValue.textContent = color.g;
    elements.blueValue.textContent = color.b;
}

function updateBulbStatus(status) {
    const statusEl = elements.bulbStatus;
    const textEl = statusEl.querySelector('.status-text');

    statusEl.className = 'status-indicator';

    switch (status) {
        case 'demo':
            statusEl.classList.add('demo');
            textEl.textContent = 'Bulb: Demo Mode - No Bulb';
            break;
        case 'connecting':
            textEl.textContent = `Bulb: Connecting to ${state.bulbIp}...`;
            break;
        case 'connected':
            statusEl.classList.add('connected');
            textEl.textContent = `Bulb: Connected (${state.bulbIp})`;
            break;
        case 'disconnected':
            statusEl.classList.add('error');
            textEl.textContent = `Bulb: Disconnected (${state.bulbIp})`;
            break;
    }
}

function showError(message) {
    elements.errorDisplay.textContent = message;
    elements.errorDisplay.classList.remove('hidden');
}

function hideError() {
    elements.errorDisplay.classList.add('hidden');
}

// =============================================================================
// Shelly Integration (Task 4.3 - 4.6)
// =============================================================================

async function sendColorToBulb(color) {
    // Skip in demo mode
    if (state.isDemoMode) return;

    // Throttle requests
    const now = Date.now();
    if (now - state.lastBulbUpdate < CONFIG.BULB_THROTTLE_MS) return;
    state.lastBulbUpdate = now;

    const url = `http://${state.bulbIp}/color/0?red=${color.r}&green=${color.g}&blue=${color.b}`;

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), CONFIG.REQUEST_TIMEOUT_MS);

        const response = await fetch(url, {
            method: 'GET',
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (response.ok) {
            state.consecutiveFailures = 0;
            if (!state.bulbConnected) {
                state.bulbConnected = true;
                updateBulbStatus('connected');
                hideError();
            }
        } else {
            handleBulbFailure();
        }
    } catch (error) {
        handleBulbFailure();
    }
}

function handleBulbFailure() {
    state.consecutiveFailures++;

    if (state.consecutiveFailures >= 3 && state.bulbConnected) {
        state.bulbConnected = false;
        updateBulbStatus('disconnected');
    }
}

// =============================================================================
// Start Application
// =============================================================================

document.addEventListener('DOMContentLoaded', init);
