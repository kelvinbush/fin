import type { Metadata } from "next";
import { Inter } from "next/font/google";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Fin - Your Financial Platform",
  description: "Secure financial platform powered by Clerk authentication",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${inter.variable} font-sans antialiased`}
        >
          <header className="w-full bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
              {/* Logo */}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-normal">F</span>
                </div>
                <span className="text-xl font-normal text-gray-900">fin</span>
              </div>

              {/* Navigation */}
              <nav className="hidden md:flex items-center gap-8">
                <a href="#" className="text-gray-600 hover:text-gray-900 font-normal">Business Analysis</a>
                <a href="#" className="text-gray-600 hover:text-gray-900 font-normal">Solutions</a>
                <a href="#" className="text-gray-600 hover:text-gray-900 font-normal">Resources</a>
                <a href="#" className="text-gray-600 hover:text-gray-900 font-normal">Results</a>
                <a href="#" className="text-gray-600 hover:text-gray-900 font-normal">Contact</a>
              </nav>

              {/* Auth Buttons */}
              <div className="flex items-center gap-4">
                <SignedOut>
                  <SignInButton mode="modal">
                    <button className="text-gray-600 hover:text-gray-900 font-normal">
                      Log In
                    </button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full font-normal transition-colors">
                      Get Started
                    </button>
                  </SignUpButton>
                </SignedOut>
                <SignedIn>
                  <UserButton />
                </SignedIn>
              </div>
            </div>
          </header>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
