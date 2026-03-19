import React from "react";
import CardSwap, { Card } from "../ui/card-swap";

const clubObjectives = [
  {
    id: "01",
    title: "Promote Awareness",
    summary:
      "Run campaigns and educational programs on child rights, protection from violence, and access to education, healthcare, and nutrition through partnerships with child-focused institutions.",
  },
  {
    id: "02",
    title: "Advocate for Change",
    summary:
      "Drive policy dialogue, research, and legal aid initiatives that strengthen child protection systems and influence child-centered public policy.",
  },
  {
    id: "03",
    title: "Community Outreach and Engagement",
    summary:
      "Partner with schools, children homes, and community organizations to deliver mentorship, health awareness, and educational support.",
  },
  {
    id: "04",
    title: "Capacity Building",
    summary:
      "Equip members with practical skills in child rights, advocacy strategy, legal frameworks, and protection policy through training and workshops.",
  },
  {
    id: "05",
    title: "Foster Dialogue, Collaboration and Networks",
    summary:
      "Create a platform for academic discourse and research, while collaborating with government agencies, NGOs, and international child welfare partners.",
  },
  {
    id: "06",
    title: "Nurture Responsible Leaders",
    summary:
      "Cultivate leadership grounded in integrity, inclusivity, professionalism, and social responsibility in every program and partnership.",
  },
];

export default function Values() {
  return (
    <section id="values" className="relative overflow-hidden bg-slate-50 py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-orange-600 uppercase">
              Values and Objectives
            </p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              What Wakili wa Watoto Stands For
            </h2>
            <p className="mt-4 max-w-2xl text-base text-gray-600 md:text-lg">
              We champion child welfare through rights education, legal advocacy, community action, and leadership development.
            </p>

            <div className="mt-8 space-y-4">
              {clubObjectives.map((objective) => (
                <article key={objective.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-700">
                      {objective.id}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900">{objective.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="relative min-h-140 rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm md:p-6">
            <CardSwap
              width={420}
              height={320}
              cardDistance={44}
              verticalDistance={52}
              delay={4200}
              pauseOnHover
              easing="smooth"
            >
              {clubObjectives.map((objective) => (
                <Card
                  key={objective.id}
                  customClass="flex flex-col justify-between bg-linear-to-br from-slate-900 via-slate-800 to-slate-700 p-6 text-left text-white"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-orange-200 uppercase">
                      Objective {objective.id}
                    </p>
                    <h3 className="mt-3 text-2xl font-bold leading-tight">{objective.title}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-slate-100">
                      {objective.summary}
                    </p>
                  </div>
                  <p className="mt-6 text-xs font-medium text-orange-100/90">Wakili wa Watoto</p>
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>
      </div>
    </section>
  );
}