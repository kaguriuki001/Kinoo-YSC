import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "Kinoo YSC",
  description: "Kinoo Youth Group Management System",
  manifest: "/manifest.json",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3b82f6" />
      </head>
      <body>
        {children}
        <Toaster position="top-center" richColors />
        <script dangerouslySetInnerHTML={{__html:"if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})})}"}} />
      </body>
    </html>
  );
}