import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wide">AQSA MALIK</h1>
        <div className="space-x-6">
          <Link href="#home" className="hover:text-blue-600">Home</Link>
          <Link href="#about" className="hover:text-blue-600">About</Link>
          <Link href="#services" className="hover:text-blue-600">Services</Link>
          <Link href="#contact" className="hover:text-blue-600">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
