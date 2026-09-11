import "./globals.css";
import Header from "./Header";
import Footer from "./Footer";
import Copy from "./Copy";
import { Karla } from "next/font/google";

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-karla",
  display: "swap",
});

export const metadata = {
  title: "Doray Reklam",
  description:
    "Doray Reklam | Tabela, dijital baskı ve profesyonel reklam çözümleri.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={karla.variable}>
      <body className="min-h-screen overflow-x-hidden bg-white font-karla antialiased">
        <Header />

        <main className="relative min-h-screen">
          {children}
        </main>

        <Footer />
        <Copy />
      </body>
    </html>
  );
}