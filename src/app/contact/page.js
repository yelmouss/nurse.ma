import Link from "next/link";

export const metadata = {
  title: "Contact | Aya Ariba",
  description: "Contacter Aya Ariba par e-mail ou par téléphone.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-10 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-start lg:gap-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-800">Contact</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
            Parlons du soin et de vos projets.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Pour toute question ou prise de contact, vous pouvez m’écrire ou m’appeler. Je serai
            ravie d’échanger avec vous.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="mailto:hariboaya0908@gmail.com"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-teal-800 px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-950"
            >
              Envoyer un e-mail
            </a>
            <a
              href="tel:+212628090879"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 px-6 text-sm font-semibold text-slate-800 transition-colors hover:border-teal-800 hover:text-teal-800"
            >
              Appeler
            </a>
          </div>
        </div>

        <section aria-label="Coordonnées d’Aya Ariba" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-45px_rgba(15,23,42,0.35)] sm:p-9">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-800">Mes coordonnées</p>
          <dl className="mt-6 divide-y divide-slate-100">
            <div className="py-5">
              <dt className="text-sm text-slate-500">E-mail</dt>
              <dd className="mt-1 font-medium text-slate-900">
                <a className="break-all hover:text-teal-800" href="mailto:hariboaya0908@gmail.com">
                  hariboaya0908@gmail.com
                </a>
              </dd>
            </div>
            <div className="py-5">
              <dt className="text-sm text-slate-500">Téléphone</dt>
              <dd className="mt-1 font-medium text-slate-900">
                <a className="hover:text-teal-800" href="tel:+212628090879">
                  +212 628 090 879
                </a>
              </dd>
            </div>
            <div className="py-5">
              <dt className="text-sm text-slate-500">Adresse</dt>
              <dd className="mt-1 leading-7 text-slate-800">
                Bouskoura, avenue Patrice Lumumba
                <br />
                Résidence Serena Park, immeuble 5, appartement N-1
              </dd>
            </div>
            <div className="py-5">
              <dt className="text-sm text-slate-500">Langues</dt>
              <dd className="mt-1 text-slate-800">Arabe · Français · Anglais</dd>
            </div>
          </dl>
          <p className="mt-3 rounded-xl bg-[#f3f6f2] p-4 text-sm leading-6 text-slate-600">
            Basée à Bouskoura, avec un parcours de formation et d’expériences professionnelles à
            Marrakech et Casablanca.
          </p>
        </section>
      </div>

      <div className="mt-16 border-t border-slate-200 pt-8">
        <Link href="/about" className="text-sm font-semibold text-teal-800 hover:text-teal-950">
          ← Revenir à la page À propos
        </Link>
      </div>
    </div>
  );
}
