import Link from "next/link";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center bg-pink-900 text-white py-6 px-10">
      <h1 className="text-xl font-bold">EduCare</h1>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/courses">Courses</Link>
      <Link href="/contact">Contact</Link>
    </div>
  );
}
