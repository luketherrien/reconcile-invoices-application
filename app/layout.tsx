import type { Metadata } from "next";
import "./globals.css";
import { FirebaseProvider } from "./providers/firebase-provider";

export const metadata: Metadata = {
  title: "Reconcile Invoices Application"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <FirebaseProvider />
        {children}
      </body>
    </html>
  );
}
