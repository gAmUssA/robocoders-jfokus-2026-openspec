## ADDED Requirements

### Requirement: Bulb IP configuration

The system SHALL read the Shelly bulb IP address from URL query parameters.

#### Scenario: IP provided via URL parameter

- **WHEN** the page loads with `?bulb=<ip-address>` in the URL
- **THEN** the system SHALL use that IP address for bulb communication

#### Scenario: No IP provided

- **WHEN** the page loads without a bulb parameter
- **THEN** the system SHALL operate in demo mode (color extraction only)
- **AND** the system SHALL indicate that no bulb is connected

### Requirement: Color transmission to bulb

The system SHALL send RGB color values to the Shelly bulb via HTTP REST API.

#### Scenario: Successful color update

- **WHEN** a new dominant color is determined
- **THEN** the system SHALL send an HTTP request to `http://<bulb-ip>/color/0?red=R&green=G&blue=B`
- **AND** the system SHALL update the UI to reflect the sent color

#### Scenario: Request throttling

- **WHEN** colors are changing rapidly
- **THEN** the system SHALL limit requests to maximum 5 per second (200ms minimum interval)
- **AND** the system SHALL send the most recent color when the throttle window opens

### Requirement: Connection error handling

The system SHALL handle network errors when communicating with the bulb.

#### Scenario: Bulb unreachable

- **WHEN** the HTTP request to the bulb fails
- **THEN** the system SHALL display a "Bulb disconnected" status
- **AND** the system SHALL continue color extraction
- **AND** the system SHALL retry on next color update

#### Scenario: Request timeout

- **WHEN** a request to the bulb times out (>2 seconds)
- **THEN** the system SHALL abort the request
- **AND** the system SHALL mark the bulb as potentially unreachable

### Requirement: Bulb connection status

The system SHALL track and display the bulb connection status.

#### Scenario: Connection status updates

- **WHEN** a request to the bulb succeeds
- **THEN** the system SHALL display "Connected" status

#### Scenario: Disconnection detection

- **WHEN** consecutive requests fail
- **THEN** the system SHALL display "Disconnected" status
