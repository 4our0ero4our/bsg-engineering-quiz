"use client";

import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <Link href="/" className="logo">
          <Image
            src="/assets/logo.png"
            alt="BSG Logo"
            width={150}
            height={50}
            style={{ height: "auto" }}
            priority
          />
        </Link>
        <nav className="nav">
          <Link href="#about">About</Link>
          <Link href="#founders">Founders</Link>
          <Link href="#events">Events</Link>
          <Link href="#reviews">Reviews</Link>
          <Link href="#contact">Contact</Link>
          <Link href="/admin" className="btn-primary">
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
