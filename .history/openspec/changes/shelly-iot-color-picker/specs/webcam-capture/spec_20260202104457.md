## ADDED Requirements

### Requirement: Camera stream initialization

The system SHALL request webcam access via getUserMedia API and display the live video stream when granted.

#### Scenario: Successful camera access

- **WHEN** the application loads
- **THEN** the system SHALL request camera permission from the browser
- **AND** upon permission grant, display the live video feed in the preview area

#### Scenario: Camera access with multiple devices

- **WHEN** multiple cameras are available
- **THEN** the system SHALL use the default camera selected by the browser

### Requirement: Permission denial handling

The system SHALL display a clear error state when camera access is denied or unavailable.

#### Scenario: User denies camera permission

- **WHEN** the user denies camera permission
- **THEN** the system SHALL display a "Camera access denied" message
- **AND** the system SHALL NOT crash or become unresponsive

#### Scenario: No camera hardware available

- **WHEN** no camera hardware is detected
- **THEN** the system SHALL display a "No camera found" message
- **AND** the system SHALL remain functional for manual color selection if available

### Requirement: Camera error recovery

The system SHALL handle camera disconnection gracefully during operation.

#### Scenario: Camera disconnected during use

- **WHEN** the camera is disconnected while streaming
- **THEN** the system SHALL display an error state
- **AND** the system SHALL stop color extraction processing
- **AND** the system SHALL allow reconnection without page refresh
