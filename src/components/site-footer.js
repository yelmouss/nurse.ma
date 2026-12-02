import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <p>Portfolio professionnel d’Aya Ariba.</p>
        <Link href="/contact" className="font-medium text-teal-800 hover:text-teal-950">
          Me contacter
        </Link>
      </div>
    </footer>
  );
}
