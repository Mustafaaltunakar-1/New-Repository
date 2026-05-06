import { Geist, Geist_Mono } from "next/font/google";
import { QuotesContextProvider } from "@/app/QuotesContext";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Random Quotes Application",
  description: "Random Quotes Application 130625",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full antialiased`}
  suppressHydrationWarning={true}
      >
        <QuotesContextProvider>
          <nav className="p-4 bg-white shadow-sm">
            <ul className="flex gap-4">
              <li>
                <Link href="/" className="hover:text-blue-500">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/user/quotes/liked" className="hover:text-blue-500">
                  Liked Quotes
                </Link>
              </li>
            </ul>
          </nav>
          {children}
        </QuotesContextProvider>
      </body>
    </html>
  );
}
