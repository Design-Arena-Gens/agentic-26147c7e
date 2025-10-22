import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import SectionHeading from '../../components/SectionHeading';
import Link from 'next/link';

export default function Admissions() {
  return (
    <>
      <Navbar />
      <main>
        <section className="section pt-14">
          <SectionHeading title="Admissions" subtitle="We welcome learners from all backgrounds" />
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <div className="card p-6">
                <p className="font-semibold">Eligibility</p>
                <ul className="mt-3 text-sm text-gray-700 list-disc list-inside">
                  <li>UG: Class 12 or equivalent</li>
                  <li>PG: Relevant undergraduate degree</li>
                  <li>Executive: 2+ years of work experience (recommended)</li>
                </ul>
              </div>
              <div className="card p-6 mt-6">
                <p className="font-semibold">Selection</p>
                <p className="text-sm text-gray-700 mt-2">Aptitude + project portfolio + interview. Scholarships available.</p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="card p-6">
                <p className="font-semibold">Ready to apply?</p>
                <p className="text-sm text-gray-700 mt-2">Start your application. It takes ~15 minutes.</p>
                <Link href="#" className="mt-4 inline-flex items-center rounded-xl bg-brand-600 text-white px-5 py-3 font-medium hover:bg-brand-700 transition">Start Application</Link>
              </div>
              <div className="card p-6 mt-6">
                <p className="font-semibold">Talk to us</p>
                <p className="text-sm text-gray-700 mt-2">Have questions about programs and fees?</p>
                <Link href="/contact" className="mt-4 inline-flex items-center rounded-xl border border-gray-300 px-5 py-3 font-medium hover:bg-gray-50 transition">Contact team</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
