# Requirements Document

## Introduction

This feature converts the existing static retinal health analysis page into an interactive demo flow. Currently the page shows hardcoded scores and parameters at all times. The new flow introduces three distinct states: an empty/idle state before any image is selected, a simulated processing/loading state after an image is chosen, and a results state where all scores and parameters are revealed. Each parameter card also gains a short descriptive tooltip so users understand what each metric means.

## Glossary

- **Demo_Page**: The main Next.js page (`app/page.tsx`) that hosts the full retinal analysis demo.
- **Upload_Button**: The green "Upload Image" button on the Demo_Page that triggers file selection.
- **File_Input**: The hidden `<input type="file">` element that opens the device file picker when activated by the Upload_Button.
- **Loader**: The full-screen or card-level animated loading overlay shown while the simulated analysis runs.
- **Analysis_Timer**: The client-side `setTimeout` that simulates backend processing (fixed duration, e.g. 3 seconds).
- **Results_View**: The state of the Demo_Page after the Analysis_Timer completes, showing all scores and parameters.
- **Idle_View**: The state of the Demo_Page before any image has been selected, where all scores and parameters are empty.
- **Parameter_Card**: Each individual metric card (Cup-to-Disc, Vein Density, Branch Points, Tortuosity, Artifact Check).
- **Parameter_Description**: The small grey explanatory text shown inside each Parameter_Card.
- **Health_Gauge**: The `RetinalHealthGauge` semicircle component displaying the overall retinal health score.
- **Probable_Conditions**: The horizontally scrollable list of condition tags shown below the Health_Gauge.

---

## Requirements

### Requirement 1: Idle State — Empty Scores and Parameters

**User Story:** As a demo viewer, I want to see blank/empty values for all scores and parameters before uploading an image, so that the demo feels realistic and the upload action has clear purpose.

#### Acceptance Criteria

1. WHEN the Demo_Page first renders without a prior upload, THE Demo_Page SHALL display the Health_Gauge with a score of 0 and no numeric label visible.
2. WHEN the Demo_Page is in the Idle_View, THE Demo_Page SHALL display each Parameter_Card with its value area showing a placeholder (e.g. "—") instead of a real value.
3. WHEN the Demo_Page is in the Idle_View, THE Demo_Page SHALL display the Probable_Conditions section with no condition tags rendered.
4. WHEN the Demo_Page is in the Idle_View, THE Demo_Page SHALL display the Artifact Check Parameter_Card value as "—" rather than "Clear".

---

### Requirement 2: Parameter Descriptions

**User Story:** As a demo viewer, I want to see a short grey description under each parameter label, so that I understand what each metric represents without needing external documentation.

#### Acceptance Criteria

1. THE Demo_Page SHALL render a Parameter_Description inside every Parameter_Card at all times (Idle_View, Loader, and Results_View).
2. THE Parameter_Description for Cup-to-Disc SHALL read: "Ratio of optic cup to disc diameter; elevated values may indicate glaucoma."
3. THE Parameter_Description for Vein Density SHALL read: "Density of visible retinal vessels; changes may signal vascular disease."
4. THE Parameter_Description for Branch Points SHALL read: "Number of vessel bifurcations detected; abnormal counts can indicate retinal stress."
5. THE Parameter_Description for Tortuosity SHALL read: "Degree of vessel curvature; high tortuosity is associated with hypertension."
6. THE Parameter_Description for Artifact Check SHALL read: "Automated check for image blur, glare, or obstruction affecting analysis quality."
7. THE Parameter_Description SHALL be styled with a font size of 11–12 px and a grey color (e.g. `text-gray-400`) to visually distinguish it from the parameter value.

---

### Requirement 3: Upload Trigger and File Selection

**User Story:** As a demo viewer, I want clicking the Upload Image button to open a file picker, so that I can select a fundus image to simulate the analysis.

#### Acceptance Criteria

1. WHEN the Upload_Button is clicked, THE Demo_Page SHALL programmatically trigger the File_Input to open the device file picker.
2. THE File_Input SHALL accept image file types only (e.g. `accept="image/*"`).
3. WHEN the user dismisses the file picker without selecting a file, THE Demo_Page SHALL remain in the Idle_View with no state change.
4. WHEN the user selects a valid image file, THE Demo_Page SHALL immediately transition from Idle_View to the Loader state.

---

### Requirement 4: Loading / Processing State

**User Story:** As a demo viewer, I want to see a loading screen after selecting an image, so that the demo feels like a real analysis is being performed.

#### Acceptance Criteria

1. WHEN the Demo_Page enters the Loader state, THE Loader SHALL be displayed in place of (or overlaying) the results area, covering the Health_Gauge and all Parameter_Cards.
2. WHEN the Demo_Page enters the Loader state, THE Loader SHALL display an animated spinner or pulsing indicator to communicate active processing.
3. WHEN the Demo_Page enters the Loader state, THE Loader SHALL display a status message such as "Analyzing retinal image…".
4. WHEN the Demo_Page enters the Loader state, THE Analysis_Timer SHALL start with a fixed duration of 3000 milliseconds.
5. WHILE the Loader is active, THE Upload_Button SHALL be disabled to prevent re-triggering the upload flow.

---

### Requirement 5: Transition to Results

**User Story:** As a demo viewer, I want the results to appear automatically after the loading completes, so that I can see the full analysis output without any extra interaction.

#### Acceptance Criteria

1. WHEN the Analysis_Timer expires, THE Demo_Page SHALL hide the Loader and display the Results_View.
2. WHEN the Demo_Page transitions to Results_View, THE Health_Gauge SHALL animate from 0 to the target score (91).
3. WHEN the Demo_Page transitions to Results_View, THE Demo_Page SHALL populate each Parameter_Card with its hardcoded demo value (Cup-to-Disc: 0.41, Vein Density: Normal, Branch Points: 14, Tortuosity: Low, Artifact Check: Clear).
4. WHEN the Demo_Page transitions to Results_View, THE Probable_Conditions SHALL render the hardcoded demo condition tags (Diabetic Retinopathy, Glaucoma Suspect, Macular Degeneration).
5. WHEN the Demo_Page is in Results_View, THE Upload_Button SHALL be re-enabled and its label SHALL change to "Re-upload Image" to allow the user to restart the demo.

---

### Requirement 6: Demo Reset

**User Story:** As a demo viewer, I want to be able to restart the demo from the results screen, so that I can show the full flow again without refreshing the page.

#### Acceptance Criteria

1. WHEN the Upload_Button is clicked while the Demo_Page is in Results_View, THE Demo_Page SHALL reset to Idle_View, clearing all scores and parameter values.
2. WHEN the Demo_Page resets to Idle_View, THE Health_Gauge SHALL return to a score of 0.
3. WHEN the Demo_Page resets to Idle_View, THE Probable_Conditions section SHALL be cleared of all condition tags.
4. WHEN the user selects a new image after a reset, THE Demo_Page SHALL run the full Loader → Results_View flow again.
