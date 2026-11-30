# Patient Management System (React + Redux Toolkit + NestJS + PostgreSQL + Razorpay)

Data flow: React -> Redux (thunks) -> REST API (axios) -> NestJS -> PostgreSQL

## 1. Database
Create an empty database:  `createdb pms`  (or use pgAdmin).
Tables are created automatically on first run (TypeORM synchronize, dev only).

## 2. Backend
cd backend
cp .env.example .env      # fill in DB password + Razorpay TEST keys
npm install
npm run start:dev         # http://localhost:3000
An admin user is created on first start from ADMIN_EMAIL / ADMIN_PASSWORD in .env.

## 3. Frontend
cd frontend
cp .env.example .env
npm install
npm run dev               # http://localhost:5173

## Database tables
users, patients, bills (patient_id FK, amount, status pending/paid, created/updated),
payments (bill_id FK, razorpay_order_id, razorpay_payment_id, razorpay_signature, amount, status created/paid/failed, created/updated)

## API
POST   /auth/login            { email, password } -> { token, user }
GET    /patients?q=           (JWT)   GET /patients/:id   POST /patients   PATCH /patients/:id   DELETE /patients/:id
GET    /bills                 (JWT)   GET /bills/:id (with payments)   POST /bills { patientId, description, amount }
GET    /payments              (JWT)   payment history
POST   /payments/order        { billId } -> Razorpay order (amount taken from the bill)
POST   /payments/verify       Razorpay signature check; marks payment and bill paid

## Razorpay
Use TEST keys from the Razorpay dashboard (Settings > API Keys). Test card: 4111 1111 1111 1111, any future expiry, any CVV.
Never commit .env or expose RAZORPAY_KEY_SECRET to the frontend.
