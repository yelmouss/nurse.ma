import Image from "next/image";
import Link from "next/link";

const highlights = [
  {
    number: "01",
    title: "Soins polyvalents",
    description: "Des stages dans plusieurs services hospitaliers et structures de santé.",
  },
  {
    number: "02",
    title: "Écoute & empathie",
    description: "Une attention sincère à la relation soignant-soigné et à la dignité de chacun.",
  },
  {
    number: "03",
    title: "Management en santé",
    description: "Un master en cours pour développer une vision globale des établissements de santé.",
  },
];

export default function Home() {
  return (
    <>
      <section className="overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:px-10 lg:py-28">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-800/15 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-900">
              <span className="size-2 rounded-full bg-teal-700" />
              Infirmière polyvalente · Marrakech
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Le soin commence par <span className="text-teal-800">l’écoute.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Je suis Aya Ariba, infirmière polyvalente et étudiante en management des
              établissements de santé. Je m’engage auprès de chaque patient avec empathie,
              rigueur et dévouement.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-teal-800 px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-950"
              >
                Découvrir mon parcours
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 px-6 text-sm font-semibold text-slate-800 transition-colors hover:border-teal-800 hover:text-teal-800"
              >
                Me contacter
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-slate-200 pt-6">
              <p className="text-sm text-slate-500">
                <span className="block text-xl font-semibold text-slate-900">2019—2022</span>
                Formation infirmière
              </p>
              <p className="text-sm text-slate-500">
                <span className="block text-xl font-semibold text-slate-900">2025—2026</span>
                Master en management
              </p>
              <p className="text-sm text-slate-500">
                <span className="block text-xl font-semibold text-slate-900">3 langues</span>
                Arabe · français · anglais
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -right-8 -top-8 size-40 rounded-full bg-amber-100/80 blur-2xl" />
            <div className="absolute -bottom-8 -left-8 size-44 rounded-full bg-teal-100/80 blur-2xl" />
            <div className="relative rounded-[2rem] border border-white bg-[#e8f0eb] p-5 shadow-[0_24px_80px_-40px_rgba(15,70,62,0.35)] sm:p-8">
              <div className="flex min-h-[390px] flex-col justify-between rounded-[1.5rem] border border-white/80 bg-[#f7f8f2] p-7 sm:min-h-[450px] sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-900/70">
                    Portfolio professionnel
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-full bg-white text-teal-800">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
                      <path
                        d="M12 21s-7-4.35-7-10.2A4.1 4.1 0 0 1 12 8.6a4.1 4.1 0 0 1 7 2.2C19 16.65 12 21 12 21Z"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinejoin="round"
                      />
                      <path d="M4 13h4l2-3 3.2 6 2-3H20" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
                <div className="py-10 text-center">
                  <div className="relative mx-auto mb-6 size-36 overflow-hidden rounded-full border-[10px] border-white bg-teal-800 shadow-lg sm:size-44">
                    <Image
                      src="/PHOTO-2026-02-07-09-52-44.jpg"
                      alt="Portrait d’Aya Ariba"
                      fill
                      sizes="(min-width: 640px) 176px, 144px"
                      className="object-cover object-[center_35%]"
                    />
                  </div>
                  <p className="text-3xl font-semibold tracking-tight text-slate-900">Aya Ariba</p>
                  <p className="mt-2 text-sm text-slate-600">Soigner avec présence et humanité</p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200 pt-5 text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                  <span>Empathie</span>
                  <span>Rigueur</span>
                  <span>Engagement</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-800">Ma démarche</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Une approche attentive, à chaque étape.
              </h2>
            </div>
            <Link href="/services" className="text-sm font-semibold text-teal-800 hover:text-teal-950">
              Voir mes expériences <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {highlights.map((item) => (
              <article key={item.number} className="rounded-2xl border border-slate-200 bg-[#fbfcfa] p-6 sm:p-7">
                <span className="text-sm font-semibold tracking-widest text-teal-800">{item.number}</span>
                <h3 className="mt-8 text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
