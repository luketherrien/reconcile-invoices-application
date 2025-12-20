# Reconcile Invoices Application

This application reconciles transactions with invoices.

## Installation

```shell
npm install
```

## Environment Setup

Copy the example environment file:

```shell
cp .env.example .env
```

Get your Firebase credentials from [Firebase Console](https://console.firebase.google.com/) (Project Settings → General → Your apps) and update the `.env` file with your values.

## Development

```shell
npm run develop
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Firebase Deployment

### Initial Setup (First Time Only)

```shell
npx firebase login
npx firebase init hosting
```

Configure during initialization:
- Public directory: `out`
- Single-page app: **No**

### Manual Deploy

```shell
npm run deploy
```

### Automatic Deployment with GitHub Actions

**Setup:**

1. Generate Firebase token:
```shell
npx firebase login:ci
```

2. Add the following secrets to your GitHub repository (`Settings → Secrets and variables → Actions → New repository secret`):

- `FIREBASE_TOKEN` - Token from step 1
- All `NEXT_PUBLIC_*` variables from your `.env` file

Once configured, pushes to `development` deploy to production and pull requests create preview channels.
