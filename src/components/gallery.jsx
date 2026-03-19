import React from "react";
import CircularGallery from "../ui/circular-gallery";

const galleryItems = [
  {
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80",
    text: "Legal Aid Clinics",
  },
  {
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1400&q=80",
    text: "School Outreach",
  },
  {
    image:
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1400&q=80",
    text: "Mentorship Sessions",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=80",
    text: "Education Support",
  },
  {
    image:
      "https://images.unsplash.com/photo-1524069290683-0457abfe42c3?auto=format&fit=crop&w=1400&q=80",
    text: "Community Dialogues",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
    text: "Policy Engagement",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-white py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
          <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-orange-600 uppercase">
            Photo Highlights
          </p>
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Moments from Our Child Rights Work
          </h2>
          <p className="mt-4 text-base text-gray-600 md:text-lg">
            Explore key activities across advocacy, outreach, education, and legal support.
          </p>
        </div>

        <div className="relative h-155 overflow-hidden rounded-2xl border border-slate-200 bg-slate-950/95 shadow-lg">
          <CircularGallery
            items={galleryItems}
            bend={1.2}
            textColor="#FFFFFF"
            borderRadius={0.08}
            font="600 28px Google Sans"
            scrollSpeed={1.8}
            scrollEase={0.04}
          />
        </div>
      </div>
    </section>
  );
}