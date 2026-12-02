import Link from "next/link";

const education = [
  {
    period: "2025—2026",
    title: "Master en management des établissements de santé (MES)",
    place: "Université Mohammed VI des Sciences et de la Santé — UM6SS",
  },
  {
    period: "2019—2022",
    title: "Diplôme d’infirmier polyvalent",
    place: "Groupe des Instituts Excel, Marrakech",
  },
  {
    period: "2018—2019",
    title: "Baccalauréat, sciences économiques",
    place: "Lycée Caddy Ayyad, Marrakech",
  },
];

const strengths = [
  "Individualisation des soins",
  "Analyse et observation",
  "Adaptabilité",
  "Inclusion",
  "Organisation",
  "Esprit d’équipe",
];

export const metadata = {
  title: "À propos | Aya Ariba",
  description: "Profil, formation et compétences d’Aya Ariba, infirmière polyvalente.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-10 lg:py-24">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-800">À propos</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
          Prendre soin de chaque personne, singulièrement.
        </h1>
        <p className="mt-7 text-lg leading-8 text-slate-600">
          Infirmière polyvalente, actuellement en formation en master de management des
          établissements de santé, je suis profondément engagée dans la relation soignant-soigné.
          Je m’investis avec empathie, rigueur et dévouement pour le bien-être et la dignité des
          patients.
        </p>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <section>
          <div className="flex items-end justify-between border-b border-slate-200 pb-4">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Formation</h2>
            <span className="text-sm text-slate-500">Mon parcours académique</span>
          </div>
          <div className="divide-y divide-slate-200">
            {education.map((item) => (
              <article key={item.title} className="grid gap-2 py-6 sm:grid-cols-[125px_1fr] sm:gap-5">
                <p className="text-sm font-semibold text-teal-800">{item.period}</p>
                <div>
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{item.place}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-teal-900 p-6 text-white sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-100">Formations complémentaires</p>
            <ul className="mt-5 grid gap-3 text-sm leading-6 text-teal-50 sm:grid-cols-2">
              <li>Audit et contrôle de gestion</li>
              <li>Leadership et habiletés de direction</li>
              <li>Gestion des ressources humaines</li>
              <li>Formations et quiz en ligne</li>
            </ul>
            <p className="mt-5 text-xs text-teal-200">Attestations et formations suivies en 2025 et 2026.</p>
          </div>
        </section>

        <aside className="space-y-10">
          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Mes compétences</h2>
            <p className="mt-2 leading-7 text-slate-600">
              Une pratique attentive qui s’adapte aux besoins et à la situation de chacun.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {strengths.map((strength) => (
                <li key={strength} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                  {strength}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Langues</h2>
            <ul className="mt-5 space-y-4">
              {["Arabe", "Français", "Anglais"].map((language) => (
                <li key={language} className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                  <span className="font-medium text-slate-800">{language}</span>
                  <span className="text-sm text-slate-500">Parlé</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="rounded-2xl bg-[#e8f0eb] p-6 sm:p-8">
            <p className="text-sm leading-7 text-slate-700">
              Mon objectif : contribuer à des soins de qualité, dans un environnement où l’écoute,
              la coordination et le respect de la personne sont essentiels.
            </p>
            <Link href="/contact" className="mt-5 inline-flex font-semibold text-teal-900 hover:text-teal-700">
              Échanger avec moi <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
