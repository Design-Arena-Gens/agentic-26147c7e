import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="section py-4">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">I</span>
            <span>IIFS</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700">
            <Link href="/about" className="hover:text-brand-700">About</Link>
            <Link href="/programs" className="hover:text-brand-700">Programs</Link>
            <Link href="/admissions" className="hover:text-brand-700">Admissions</Link>
            <Link href="/contact" className="hover:text-brand-700">Contact</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/admissions" className="hidden sm:inline-flex items-center rounded-xl bg-brand-600 text-white px-4 py-2 text-sm font-medium hover:bg-brand-700 transition">Apply Now</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
