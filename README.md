# Patient Management System

A browser-based patient management dashboard for managing patient records, appointments, and billing.

## Features

- **Patient records:** Add, edit, delete, search, and filter patients by status.
- **Patient details:** Store age, gender, phone number, blood group, status, and diagnosis notes.
- **Appointments:** Schedule appointments, prevent doctor time conflicts, and mark appointments as completed or cancelled.
- **Billing:** Create paid or pending bills, collect pending payments, delete bills, and view printable payment receipts.
- **Dashboard:** View totals for patients, admissions, critical cases, scheduled appointments, collected revenue, and pending dues.
- **Local persistence:** Data is stored in the browser with `localStorage`.
- **Responsive theme:** Supports desktop and mobile layouts with light and dark themes.

## Demo Login

Open `index.html` and sign in with:

- **Username:** `admin`
- **Password:** `admin123`

> This is a front-end demo login only. It does not provide secure authentication or protect stored medical data.

## Run the Project

1. Open [index.html](index.html) in a web browser.
2. Sign in using the demo credentials.
3. Add patients and use the Patients, Appointments, and Billing tabs.

For a better local web experience, serve the folder with a static server:

```powershell
py -m http.server 8000
```

Then visit `http://localhost:8000`.

## Data Storage

The application stores these browser-local collections:

- `pms_patients`
- `pms_appts`
- `pms_bills`
- `pms_payments`

Clearing the browser's site data removes the saved records. Data does not synchronize across browsers or devices.

## File

- [index.html](index.html) - Complete application markup, styles, and JavaScript.

## Privacy Notice

Do not use this demo to store real patient or confidential healthcare information. It has no backend, encryption, access control, audit logging, backup service, or compliance controls.
