import React from "react";
import CardNav from "../ui/card-nav";

const navItems = [
  {
    label: "About Us",
    bgColor: "#101828",
    textColor: "#fff",
    links: [
      { label: "Mission", href: "#mission", ariaLabel: "Go to mission section" },
      { label: "Impact", href: "#impact", ariaLabel: "Go to impact section" },
    ],
  },
  {
    label: "Programs",
    bgColor: "#1D2939",
    textColor: "#fff",
    links: [
      { label: "Legal Aid", href: "#programs", ariaLabel: "Go to legal aid programs" },
      { label: "Child Safety", href: "#programs", ariaLabel: "Go to child safety programs" },
    ],
  },
  {
    label: "Get Involved",
    bgColor: "#344054",
    textColor: "#fff",
    links: [
      { label: "Volunteer", href: "#volunteer", ariaLabel: "Go to volunteer section" },
      { label: "Contact", href: "#contact", ariaLabel: "Go to contact section" },
    ],
  },
];

export default function Navbar() {
  return (
    <header className="relative z-50">
      <CardNav
        logo="/favicon.svg"
        logoAlt="Wakili wa Watoto"
        items={navItems}
        baseColor="#ffffff"
        menuColor="#111827"
        buttonBgColor="#F97316"
        buttonTextColor="#ffffff"
        ease="power3.out"
      />
    </header>
  );
}