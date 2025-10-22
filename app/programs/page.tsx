import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import SectionHeading from '../../components/SectionHeading';

export default function Programs() {
  return (
    <>
      <Navbar />
      <main>
        <section className="section pt-14">
          <SectionHeading title="Programs" subtitle="Structured pathways with hands-on projects and mentors." />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Undergraduate', points: ['B.Tech + AI Minor', 'BBA Digital Business', 'B.Des Future Systems'] },
              { name: 'Postgraduate', points: ['M.Tech AI/Robotics', 'MBA Product & Analytics'] },
              { name: 'Executive & K-12', points: ['Executive Upskilling', 'AI Literacy for Schools'] },
            ].map((p) => (
              <div key={p.name} className="card p-6">
                <p className="font-semibold">{p.name}</p>
                <ul className="mt-3 text-sm text-gray-700 list-disc list-inside">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
