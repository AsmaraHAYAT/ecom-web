import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-pink-400 py-5">
      <div className="flex justify-center gap-10 font-semibold text-black">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
