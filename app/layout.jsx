import { Cormorant_Garamond, Open_Sans } from "next/font/google";
import CookieConsent from "./components/cookie-consent";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans"
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-cormorant"
});

export const metadata = {
  title: "Levana Wigs | Perruques premium & formations",
  description:
    "Levana Wigs propose des perruques premium, des modeles modernes, reparation et formation en ligne.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${openSans.variable} ${cormorant.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://images.pixieset.com" />
        <link rel="preconnect" href="https://images.pixieset.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
