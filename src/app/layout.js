import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer/Footer";
import ScrollNavbar from "@/components/Navbar/ScrollNavbar";
import { Providers } from "@/components/Providers";
import PageTransition from "@/components/PageTransition";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

export const metadata = {
  title: "CabHub - Trusted Cab Services",
  description: "Best cab booking service in New York. Book your ride now with CabHub - Premium cab services available 24/7.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <ScrollNavbar />
          <PageTransition>
        {children}
          </PageTransition>
        <Footer />
        </Providers>
      </body>
    </html>
  );
}
