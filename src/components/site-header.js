import Link from "next/link";

const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "À propos" },
  { href: "/services", label: "Expériences" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="border-b border-slate-200/80 bg-[#fbfcfa]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="Aya Ariba, accueil">
          <span className="flex size-11 items-center justify-center rounded-full bg-teal-800 text-sm font-semibold tracking-wide text-white">
            AA
          </span>
          <span>
            <span className="block font-semibold tracking-tight text-slate-900">Aya Ariba</span>
            <span className="block text-xs text-slate-500">Infirmière polyvalente</span>
          </span>
        </Link>
        <nav aria-label="Navigation principale" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-800"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
