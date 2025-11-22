# NileCare - Medical Tourism Platform

A complete medical tourism platform connecting patients with doctors in Egypt, including hotel and transport booking.

## What You Need

- **Node.js** (version 16 or higher)
- **.NET 8 SDK**
- **SQL Server** (LocalDB or full version)

## Quick Start

### 1. Setup Database

Open a terminal in the `Backend` folder and run:

```powershell
dotnet ef database update
```

This creates the database and adds sample data automatically.

### 2. Start Backend

In the `Backend` folder:

```powershell
dotnet run
```

Backend runs on: http://localhost:5000

### 3. Start Frontend

In the `Frontend` folder:

```powershell
npm install
npm run dev
```

Frontend runs on: http://localhost:5173

## Test Accounts

### Patient Account

- **Email:** stefan.mueller@email.com
- **Password:** Password123!
- **Phone:** +20 123 456 7890

### Doctor Account

- **Email:** dr.ahmed@nileheart.com
- **Password:** Doctor123!
- **Phone:** +20 100 234 5678

## Sample Data Included

The database includes:

- 2 doctors (1 platform doctor, 1 legacy)
- 1 patient with medical profile
- 3 appointments (2 completed, 1 confirmed)
- 2 hotels with bookings
- 3 transport options with bookings

## Features

### For Patients

- Find and book doctors
- Manage appointments
- Book hotels (wheelchair accessible options)
- Book transport (wheelchair accessible vans)
- Upload medical records
- Chat with doctors
- Medical profile management

### For Doctors

- View all appointments
- Accept/Complete appointments
- View patient medical records
- Add notes to appointments
- Chat with patients

## Folder Structure

```
NileCareAPI/          # Backend (.NET 8 Web API)
nilecare-client/      # Frontend (React + Vite)
```

## Need to Reset?

To delete and recreate the database:

```powershell
cd NileCareAPI
dotnet ef database drop
dotnet ef database update
```

## Ports

- Backend: http://localhost:5000
- Frontend: http://localhost:5173

## Tech Stack

- **Frontend:** React, React Router, Bootstrap, Axios
- **Backend:** .NET 8, ASP.NET Core Identity, Entity Framework Core
- **Database:** SQL Server
- **Authentication:** JWT tokens
