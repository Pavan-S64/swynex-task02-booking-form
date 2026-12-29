# Service Booking Form - Task 02

## Project
Simulated service booking website project for Swynex internship.
This task implements a booking form and validates user input with actionable errors.

All data used is synthetic / fake practice data. No real customer or student records are used.

## Tools Used
- HTML for form structure
- CSS for design
- JavaScript for validation
- VS Code for coding
- Chrome browser for testing

## Input Files
- `practice-data.csv` - Supplied practice input with 24 records and 5 fields
- `data-dictionary.csv` - Meaning of each field
- `mock-input.json` - Same practice data in JSON format (if included)

Fields used from input:
- `service_id` - Example: SERVICE-0001
- `name` - Example: Sample A
- `duration_min` - Duration in minutes, example: 84
- `price` - Example: 306
- `available_slot` - Example: 11:00

## How to Run
1. Download or clone this folder.
2. Open `index.html` in a web browser.
3. Fill the booking form and click **Book Service**.
4. If input is wrong, a red actionable error is shown below the field.
5. If input is correct, a green booking successful message is shown.

No installation is required.

## Validation Rules / Assumptions
These rules are based on patterns in `practice-data.csv`:

1. `service_id` is required and must be like `SERVICE-0001` (SERVICE- and 4 digits).
2. `name` is required and must be Sample A, Sample B, or Sample C.
3. `duration_min` is required and must be between 1 and 120 minutes.
4. `price` is required and must be above 0.
5. `available_slot` is required and must be 09:00, 11:00, or 15:30.

Missing values are not silently replaced. Empty fields show a required error.

## Validation Evidence
Test results are recorded in `validation-template.csv`.

| Test | Case | Expected | Observed | Result |
|---|---|---|---|---|
| T01 | Normal input | Booking successful message for SERVICE-0001 | Booking successful for SERVICE-0001 (Sample A) at 11:00 | Pass |
| T02 | Missing or empty input | Required error below all 5 fields | Required error shown below all 5 fields | Pass |
| T03 | Constraint violation | Price must be above 0 error for price -100 | Price must be above 0. Example: 306 error shown | Pass |

Screenshots are available in the `screenshots` folder:
- `screenshots/T01-normal-input.png`
- `screenshots/T02-empty-input.png`
- `screenshots/T03-constraint-violation.png`

## Output Files
- `index.html` - Booking form structure
- `style.css` - Form design
- `script.js` - Validation logic
- `validation-template.csv` - Filled validation test results
- `screenshots/` - Evidence screenshots

## Limitations
- This is a simulated practice project, not a real booking system.
- No database is used, so booking data is not saved after page refresh.
- Only synthetic sample data (Sample A, Sample B, Sample C) is supported.
- Available slots are fixed to 09:00, 11:00, and 15:30 based on practice data.