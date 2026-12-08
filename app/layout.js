import { Bodoni_Moda } from "next/font/google";
import localFont from "next/font/local";
import PaperSheet from "../components/PaperSheet";
import "./globals.css";

const body = localFont({
  src: [
    {
      path: "./fonts/apercu-mono-pro/ApercuMonoProRegular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/apercu-mono-pro/ApercuMonoProBold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-body",
  display: "swap",
});

const heading = localFont({
  src: "./fonts/Noto-Serif-Display-SemiCondensed-ExtraLight/NotoSerifDisplay-SemiCondensedExtraLight.ttf",
  weight: "200",
  style: "normal",
  variable: "--font-heading",
  display: "swap",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-bodoni",
});

export const metadata = {
  title: "Adriana Vasquez",
  description:
    "Adriana Vásquez is a physics and electrical engineering graduate from Oaxaca, based in London.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable} ${bodoni.variable}`}>
      <body>
        <PaperSheet />
        {children}
      </body>
    </html>
  );
}
