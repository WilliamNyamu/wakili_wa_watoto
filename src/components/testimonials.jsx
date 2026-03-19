"use client";

import React from "react";
import { InfiniteMovingCards } from "../ui/infinite-moving-cards";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-linear-to-b from-slate-50 to-white py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
          <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-orange-600 uppercase">
            Testimonials
          </p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Voices from Our Community
          </h2>
          <p className="mt-4 text-base text-gray-600 md:text-lg">
            Families, partners, and volunteers share how Wakili wa Watoto is making child protection practical, accessible, and impactful.
          </p>
        </div>

        <div className="relative rounded-2xl border border-slate-200 bg-white/90 px-2 py-6 shadow-sm md:px-4 md:py-8">
          <InfiniteMovingCards
            items={testimonials}
            direction="right"
            speed="normal"
            pauseOnHover
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "The legal clinic helped me understand my child&apos;s rights and where to seek support. For the first time, I felt heard and guided.",
    name: "Grace M.",
    title: "Parent and Community Member",
  },
  {
    quote:
      "Working with Wakili wa Watoto has strengthened referral pathways for vulnerable children in our school network.",
    name: "James K.",
    title: "School Administrator",
  },
  {
    quote:
      "Their workshops gave our student leaders practical knowledge on child protection policy and responsible advocacy.",
    name: "Asha N.",
    title: "University Club Member",
  },
  {
    quote:
      "As a volunteer, I appreciate the professionalism and compassion in every outreach activity. The impact is visible.",
    name: "Brian T.",
    title: "Volunteer Mentor",
  },
  {
    quote:
      "Our collaboration has expanded access to rights awareness resources for children and caregivers across multiple communities.",
    name: "Partnership Team",
    title: "Child Welfare Organization",
  },
];
