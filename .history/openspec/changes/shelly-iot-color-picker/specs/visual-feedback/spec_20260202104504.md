## ADDED Requirements

### Requirement: Video preview display

The system SHALL display the live webcam feed prominently for audience visibility.

#### Scenario: Video preview rendering

- **WHEN** the camera stream is active
- **THEN** the system SHALL display the video feed in a large preview area
- **AND** the preview SHALL be sized for visibility from stage distance

### Requirement: Current color display

The system SHALL display the currently detected dominant color prominently.

#### Scenario: Color swatch rendering

- **WHEN** a dominant color is calculated
- **THEN** the system SHALL display a large color swatch filled with that color
- **AND** the system SHALL display the RGB values as text

#### Scenario: Color transitions

- **WHEN** the dominant color changes
- **THEN** the system SHALL update the color swatch immediately
- **AND** the transition SHALL be visually smooth

### Requirement: Connection status indicators

The system SHALL clearly indicate the status of camera and bulb connections.

#### Scenario: Camera status display

- **WHEN** the camera is connected
- **THEN** the system SHALL display a green "Camera: Connected" indicator

#### Scenario: Camera error status

- **WHEN** the camera has an error or is denied
- **THEN** the system SHALL display a red indicator with the error type

#### Scenario: Bulb status display

- **WHEN** a bulb IP is configured
- **THEN** the system SHALL display the bulb connection status (Connected/Disconnected)

#### Scenario: Demo mode indicator

- **WHEN** no bulb IP is configured
- **THEN** the system SHALL display "Demo Mode - No Bulb" indicator

### Requirement: Stage-visible UI design

The system SHALL use large, high-contrast UI elements visible from audience distance.

#### Scenario: Font sizing

- **WHEN** displaying text elements
- **THEN** the system SHALL use large font sizes (minimum 24px for labels)
- **AND** the system SHALL use high contrast colors (dark on light or vice versa)

#### Scenario: Color swatch sizing

- **WHEN** displaying the color swatch
- **THEN** the swatch SHALL be at least 200x200 pixels
- **AND** the swatch SHALL have a visible border for contrast against any background

### Requirement: Error state visibility

The system SHALL display errors in a way that is immediately noticeable.

#### Scenario: Error display styling

- **WHEN** an error occurs (camera or bulb)
- **THEN** the system SHALL display the error with a red/warning color scheme
- **AND** the error message SHALL be concise and actionable
