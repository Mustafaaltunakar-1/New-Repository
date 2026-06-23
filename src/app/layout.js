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
        className={`${geistSans.variable} ${geistMono.variable} min-h-full antialiased bg-base-200 text-base-content`}
        suppressHydrationWarning={true}
      >
        <QuotesContextProvider>
          <nav className="p-4 bg-base-100 shadow-md border-b border-base-300/50 transition-colors duration-300">
            <ul className="flex gap-6 w-full max-w-7xl mx-auto px-4 font-medium">
              <li>
                <Link
                  href="/"
                  className="hover:text-primary transition-colors duration-200 text-sm tracking-wide"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/user/quotes/liked"
                  className="hover:text-primary transition-colors duration-200 text-sm tracking-wide"
                >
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
