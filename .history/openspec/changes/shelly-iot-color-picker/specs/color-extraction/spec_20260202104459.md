## ADDED Requirements

### Requirement: Frame sampling for color extraction

The system SHALL sample video frames at a consistent rate to extract color data without blocking the UI.

#### Scenario: Continuous frame sampling

- **WHEN** the camera stream is active
- **THEN** the system SHALL sample frames at 10-15 frames per second
- **AND** the system SHALL NOT block UI responsiveness during sampling

#### Scenario: Sampling paused when camera unavailable

- **WHEN** the camera stream stops or errors
- **THEN** the system SHALL pause frame sampling
- **AND** the system SHALL retain the last known color until resumed

### Requirement: Dominant color calculation

The system SHALL calculate the dominant color from sampled video frames using pixel analysis.

#### Scenario: Color calculation from frame

- **WHEN** a video frame is sampled
- **THEN** the system SHALL draw the frame to a hidden canvas
- **AND** the system SHALL sample a grid of pixels across the frame
- **AND** the system SHALL calculate the average RGB values from sampled pixels

#### Scenario: Consistent color output format

- **WHEN** a dominant color is calculated
- **THEN** the system SHALL output the color as RGB values (0-255 per channel)
- **AND** the system SHALL emit the color for downstream consumers

### Requirement: Sampling efficiency

The system SHALL use efficient sampling to minimize CPU usage.

#### Scenario: Grid-based pixel sampling

- **WHEN** extracting color from a frame
- **THEN** the system SHALL sample pixels at intervals (not every pixel)
- **AND** the system SHALL use a grid pattern covering the frame area
