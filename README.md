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

### Deploy

```shell
npm run deploy
```
