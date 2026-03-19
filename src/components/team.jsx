"use client";

import React from "react";
import { Carousel } from "../ui/carousel";

const teamSlides = [
  {
    title: "Adv. Amina Mwakalinga",
    subtitle: "Child Rights Lawyer",
    description: "Leads court representation and emergency legal response for vulnerable children.",
    button: "View Profile",
    href: "#team",
    src: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Adv. Kelvin Mushi",
    subtitle: "Community Legal Officer",
    description: "Coordinates legal awareness clinics and child protection outreach in local communities.",
    button: "View Profile",
    href: "#team",
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Neema Hassan",
    subtitle: "Social Work Advocate",
    description: "Supports families and survivors through safe referral pathways and case follow-up.",
    button: "View Profile",
    href: "#team",
    src: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Brian Nyerere",
    subtitle: "Program Coordinator",
    description: "Oversees partner collaboration to scale child-focused legal aid across regions.",
    button: "View Profile",
    href: "#team",
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Team() {
  return (
    <section id="team" className="relative overflow-hidden bg-white py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
          <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-orange-600 uppercase">
            Our Team
          </p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Meet the People Behind Wakili wa Watoto
          </h2>
          <p className="mt-4 text-base text-gray-600 md:text-lg">
            A multidisciplinary team of advocates committed to protecting children through legal action and community care.
          </p>
        </div>

        <Carousel slides={teamSlides} autoPlay autoPlayInterval={5500} />
      </div>
    </section>
  );
}
