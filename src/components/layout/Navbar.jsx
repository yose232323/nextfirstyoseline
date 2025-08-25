"use client";

import Link from "next/link";

export function Navbar() {
  return (
    <div className="bg-gray-200 w-full shadow-lg flex justify-between px-4 py-2">
      <div className="font-bold text-purple-800">
        <Link href="/">Next App</Link>
      </div>

      <div className="flex gap-4">
        <Link href="/contact" className="text-purple-950 hover:text-purple-700">
          Contact
        </Link>
        <Link
          href="/products"
          className="text-purple-950 hover:text-purple-700"
        >
          Products
        </Link>
        <Link href="/users" className="text-purple-950 hover:text-purple-700">
          Users
        </Link>
        <Link href="/myinfo" className="text-purple-950 hover:text-purple-700">
          myinfo
        </Link>
        <Link
          href="/services"
          className="text-purple-950 hover:text-purple-700"
        >
          services
        </Link>
        <Link
          href="/features"
          className="text-purple-950 hover:text-purple-700"
        >
          features
        </Link>
      </div>
    </div>
  );
}
