# Measurement App — TODO

## Phase 1 — Navigation & Dashboard
- [x] Set up UI5 routing (multiple pages/views)
- [x] Create a Landing/Dashboard view
- [x] Show total number of Devices and Measurements as stat cards
- [x] Add navigation between Dashboard, Devices, and Measurements pages

## Phase 2 — Forms & Write Operations
- [x] Create Device form (name, type fields + submit button)
- [x] Create Measurement form (value, timestamp + device dropdown)
- [x] Hook forms up to OData POST operations via CAP
- [x] Add basic form validation

## Phase 2.5 — Delete Operations
- [x] Add delete button to Devices table
- [x] Add delete button to Measurements table
- [x] Implement cascading delete (deleting a device deletes its measurements)

## Phase 3 — Role Based Access
- [ ] Add authentication to CAP (users, roles)
- [ ] Define roles: `viewer`, `worker`, `admin`
- [ ] Restrict CAP service operations by role (CDS annotations)
- [ ] Conditionally show/hide UI elements in UI5 based on role

---

## Useful commands to remember
```bash
# Deploy schema changes
cds deploy --to sqlite:measurement.db

# Run backend
cds watch

# Run frontend (from app/com.testo.measurement)
npm start
```