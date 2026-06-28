# HR Management Software (HRMS) - Modular Monolithic System

This repository contains the source code for the HR Management Software (HRMS), structured as a modular monolithic system with an ASP.NET Core backend and a Next.js frontend.

---

## 🏗️ Repository Architecture

The project is split into two main sections:

1. **Backend ([`HRMS_Modular_Monolithic_BolierPlate Without Git`](file:///Users/rajveersharma/Downloads/JECRC%20Assessment/HRMS_Modular_Monolithic_BolierPlate%20Without%20Git))**: 
   * A modular monolithic architecture built using `.NET 8 / ASP.NET Core`.
   * Integrates PostgreSQL database, GraphQL API, Azure Key Vault, Azure Blob Storage, and telemetry monitoring.
2. **Frontend ([`nextjs-boiler-plate-v16.0.3`](file:///Users/rajveersharma/Downloads/JECRC%20Assessment/nextjs-boiler-plate-v16.0.3))**:
   * A modern UI built with `Next.js 15` (App Router) & `TypeScript`.
   * Configured with Redux Toolkit, Zustand, Tailwind CSS, Apollo Client (GraphQL integration), and built-in edge middleware authentication guards.

---

## ⚙️ Prerequisites

Ensure you have the following installed on your system:
* **.NET 8.0 SDK** or higher
* **Node.js** (v18.x or v20.x recommended) & `npm`
* **PostgreSQL** (running locally or accessible via remote network)
* **Visual Studio / Rider** or **VS Code** (with C# Dev Kit extension)

---

## 🚀 Getting Started

### 1. Database Setup
Create a PostgreSQL database named `HRMS`. By default, the application looks for a local instance with user `postgres` and password `postgress`. 

### 2. Backend Setup (`HRMS.API`)

1. Open your terminal and navigate to the API directory:
   ```bash
   cd "HRMS_Modular_Monolithic_BolierPlate Without Git/API/HRMS.API"
   ```
2. Restore package dependencies:
   ```bash
   dotnet restore
   ```
3. Set up your local credentials inside `appsettings.Development.json` (this file is ignored by Git to prevent leaks):
   ```json
   {
     "KeyVaultURL": "https://<your-key-vault>.vault.azure.net/",
     "ClientId": "<your-azure-client-id>",
     "ClientSecret": "<your-azure-client-secret>",
     "TenantId": "<your-azure-tenant-id>"
   }
   ```
4. Run the backend server:
   ```bash
   dotnet run
   ```
   * The backend will start on **`http://localhost:7007`** by default.
   * You can access the GraphQL sandbox at **`http://localhost:7007/graphql`** in development.

---

### 3. Frontend Setup (`Next.js`)

1. Navigate to the Next.js directory:
   ```bash
   cd nextjs-boiler-plate-v16.0.3
   ```
2. Create your local environment configuration file:
   Create a `.env.development.local` file at the root of the frontend folder:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:7007
   NEXT_PUBLIC_GRAPHQL_URL=http://localhost:7007/graphql
   NEXT_PUBLIC_DISABLE_AUTH=true
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to **`http://localhost:3000`** to view the application.

---

## 🛡️ Security & Credentials Best Practices

To prevent credentials from being pushed to GitHub:
1. **Never** put sensitive passwords, keys, or client secrets in `appsettings.json` or `.env.example` files.
2. Store your local secrets in `appsettings.Development.json` (for backend) and `.env.development.local` (for frontend).
3. The root [`.gitignore`](file:///Users/rajveersharma/Downloads/JECRC%20Assessment/.gitignore) is set up to block these files automatically.
