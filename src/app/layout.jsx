import { Suspense } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer"; 
import { SoundProvider } from "@/context/SoundContext";
import { InvasionProvider } from "@/context/InvasionContext";
import AuthProvider from "@/context/AuthProvider";
import { TimezoneProvider } from "@/context/TimezoneContext";
import TimeSync from "@/components/layout/TimeSync";

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter" 
});

const mono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono" 
});

export const metadata = {
  title: "L2M Boss Timer",
  description: "Boss Timer l2m",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* ✅ HAPUS bg-black dan text-white agar mengikuti globals.css */}
      <body className={`${inter.variable} ${mono.variable} antialiased font-sans font-medium flex flex-col min-h-screen`}>
        <AuthProvider>
          <TimeSync /> 
          
          <SoundProvider>
            <TimezoneProvider> 
              <InvasionProvider>
                
                {/* Header */}
                <Suspense fallback={<div className="h-[60px] bg-black border-b border-zinc-900 w-full" />}>
                  <Header />
                </Suspense>
                
                {/* Main Content */}
                <main className="flex-grow">
                  {children}
                </main>

                {/* Footer */}
                <Footer />

              </InvasionProvider>
            </TimezoneProvider> 
          </SoundProvider>
          
        </AuthProvider>
      </body>
    </html>
  );
}