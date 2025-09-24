import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "AQSA MALIK Corporate",
  description: "Professional corporate site for AQSA MALIK with services and contact info.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <Navbar />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
