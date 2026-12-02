import Link from "next/link";

const experiences = [
  {
    period: "2025—aujourd’hui",
    place: "Concentrix Maroc",
    role: "Encadrante",
    details: [
      "Encadrement et accompagnement des nouvelles recrues en production.",
      "Évaluation des connaissances et mise en place d’actions correctives ciblées.",
      "Suivi des performances et validation des résultats opérationnels.",
    ],
    accent: true,
  },
  {
    period: "2024—2025",
    place: "Concentrix Maroc",
    role: "Conseillère clientèle",
    details: ["Expérience en relation client et accompagnement des interlocuteurs."],
  },
  {
    period: "2023",
    place: "Clinique Charaf, Marrakech",
    role: "Stage — réanimation chirurgie cardio-vasculaire (CCV)",
    details: ["Découverte du service de réanimation en chirurgie cardio-vasculaire."],
  },
  {
    period: "2022",
    place: "Centre de vaccination COVID-19, Marrakech",
    role: "Campagne de vaccination",
    details: ["Participation à la vaccination contre le COVID-19 — 60 heures."],
  },
  {
    period: "2021—2022",
    place: "RESSP — établissements de soins de santé primaire, Marrakech",
    role: "Stages en soins de santé primaire",
    details: [
      "Centre de santé Hay Mohammadi — 240 heures.",
      "Centre de santé Massira — 40 heures.",
      "Participation à une campagne de vaccination contre le COVID-19.",
    ],
  },
  {
    period: "2021—2022",
    place: "Hôpital Ibn Zohr, Marrakech",
    role: "Stages hospitaliers",
    details: [
      "Médecine — 240 h · Pédiatrie — 200 h.",
      "Dermatologie — 40 h · Réanimation médicale — 40 h.",
      "Obstétrique — 40 h.",
    ],
  },
  {
    period: "2021",
    place: "Centre Hospitalier Universitaire Mohammed VI, Marrakech",
    role: "Stages hospitaliers",
    details: [
      "Chirurgie — 240 h · Bloc opératoire — 80 h.",
      "Oncologie — 60 h · Hémodialyse — 60 h.",
      "Réanimation chirurgicale — 40 h · Urgences — 40 h · Gynécologie — 40 h.",
    ],
  },
  {
    period: "2020",
    place: "Hôpital Antakki, Marrakech",
    role: "Stages d’observation",
    details: ["Ophtalmologie — 40 heures.", "ORL — 40 heures."],
  },
];

export const metadata = {
  title: "Expériences | Aya Ariba",
  description: "Expériences professionnelles et stages cliniques d’Aya Ariba.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-10 lg:py-24">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-800">Expériences</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
          Un parcours construit au contact du terrain.
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-600">
          Mes expériences couvrent différents services hospitaliers, les soins de santé primaire
          et des fonctions d’accompagnement et d’encadrement.
        </p>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <aside className="h-fit rounded-2xl bg-teal-900 p-7 text-white lg:sticky lg:top-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-200">Expérience clinique</p>
          <h2 className="mt-4 text-2xl font-semibold">Des contextes de soins variés</h2>
          <p className="mt-4 leading-7 text-teal-50">
            Médecine, pédiatrie, chirurgie, oncologie, réanimation et soins de santé primaire :
            des stages qui ont nourri une approche polyvalente et attentive.
          </p>
          <Link href="/contact" className="mt-7 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-teal-900 transition-colors hover:bg-teal-50">
            Prendre contact
          </Link>
        </aside>

        <section aria-label="Parcours professionnel et stages" className="space-y-5">
          {experiences.map((experience) => (
            <article
              key={`${experience.period}-${experience.place}`}
              className={`rounded-2xl border p-6 sm:p-7 ${
                experience.accent ? "border-teal-800/20 bg-teal-50/70" : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-teal-800">{experience.period}</p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">{experience.place}</h2>
                  <p className="mt-1 text-sm font-medium text-slate-600">{experience.role}</p>
                </div>
                {experience.accent && (
                  <span className="w-fit rounded-full bg-teal-800 px-3 py-1 text-xs font-semibold text-white">
                    Poste actuel
                  </span>
                )}
              </div>
              <ul className="mt-5 space-y-2 border-t border-slate-200/80 pt-4 text-sm leading-6 text-slate-600">
                {experience.details.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-700" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
