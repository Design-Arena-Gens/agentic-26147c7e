import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SectionHeading from '../components/SectionHeading';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="section pt-14">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs text-brand-700 mb-4">
                <span className="h-2 w-2 rounded-full bg-brand-600" />
                Reimagining Indian education
              </div>
              <h1 className="text-4xl sm:text-5xl font-semibold leading-tight tracking-tight">
                Indian Institute of Future Skills
              </h1>
              <p className="mt-5 text-lg text-gray-700 max-w-2xl">
                IIFS blends AI, design thinking, and industry projects to build future-ready talent across India.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/admissions" className="inline-flex items-center rounded-xl bg-brand-600 text-white px-5 py-3 font-medium hover:bg-brand-700 transition">Apply Now</Link>
                <Link href="/programs" className="inline-flex items-center rounded-xl border border-gray-300 px-5 py-3 font-medium hover:bg-gray-50 transition">Explore Programs</Link>
              </div>
              <p className="mt-4 text-sm text-gray-500">UG • PG • Executive • K-12 AI Literacy</p>
            </div>
            <div className="lg:col-span-5">
              <div className="card p-6 bg-gradient-to-br from-brand-50 to-white">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { title: 'AI & Data', desc: 'ML, LLMs, MLOps' },
                    { title: 'Design & Maker', desc: 'Design thinking, robotics' },
                    { title: 'Digital Business', desc: 'Product, growth, no-code' },
                    { title: 'Civic Tech', desc: 'GovTech, public data' },
                  ].map((item) => (
                    <div key={item.title} className="rounded-xl bg-white p-4 border border-gray-100 shadow-sm">
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="text-xs text-gray-600 mt-1">{item.desc}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-4">Curriculum co-designed with industry and startups</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="section">
          <SectionHeading overline="Why IIFS" title="Designed for the next decade" subtitle="A modern, India-first education model focused on employability, innovation, and inclusion." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Project-first learning', body: 'Build a portfolio with studio projects, internships, and hackathons.' },
              { title: 'AI fluency for all', body: 'Every learner becomes AI-literate—from K-12 to executives.' },
              { title: 'Industry mentors', body: 'Guidance from founders, engineers, and policy leaders.' },
              { title: 'Affordable, scalable', body: 'Hybrid model, local hubs, and scholarships for access.' },
              { title: 'National mission', body: 'Aligned with NEP, Atmanirbhar Bharat, and Digital India.' },
              { title: 'Career outcomes', body: 'Placement support, apprenticeships, and startup incubation.' },
            ].map((f) => (
              <div key={f.title} className="card p-6">
                <p className="font-semibold">{f.title}</p>
                <p className="text-sm text-gray-600 mt-2">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Programs preview */}
        <section className="section">
          <SectionHeading overline="Programs" title="Learner pathways" subtitle="Undergraduate, postgraduate, executive, and K‑12 AI literacy." />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Undergraduate', desc: 'B.Tech + AI minor, BBA Digital, B.Des Future Systems' },
              { name: 'Postgraduate', desc: 'M.Tech AI/Robotics, MBA Product & Analytics' },
              { name: 'Executive & K-12', desc: 'Executive upskilling and nationwide AI literacy for schools' },
            ].map((p) => (
              <div key={p.name} className="card p-6 flex flex-col">
                <p className="font-semibold">{p.name}</p>
                <p className="text-sm text-gray-600 mt-2 flex-1">{p.desc}</p>
                <Link href="/programs" className="mt-4 text-sm font-medium text-brand-700">Learn more →</Link>
              </div>
            ))}
          </div>
        </section>

        {/* Callout */}
        <section className="section">
          <div className="card p-8 bg-gradient-to-r from-brand-600 to-brand-700 text-white">
            <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
              <div>
                <p className="text-xl font-semibold">Partner with IIFS</p>
                <p className="text-sm text-brand-100 mt-1">Institutions, industry, and governments—let’s co-create India’s talent engine.</p>
              </div>
              <Link href="/contact" className="inline-flex items-center rounded-xl bg-white text-brand-700 px-5 py-3 font-medium hover:bg-brand-50 transition">Get in touch</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
