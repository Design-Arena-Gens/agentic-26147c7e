import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import SectionHeading from '../../components/SectionHeading';

export default function Contact() {
  return (
    <>
      <Navbar />
      <main>
        <section className="section pt-14">
          <SectionHeading title="Contact" subtitle="Institutions, partners, media—reach out to collaborate." />
          <div className="grid lg:grid-cols-2 gap-6">
            <form className="card p-6 grid grid-cols-1 gap-4">
              <div>
                <label className="text-sm font-medium">Name</label>
                <input className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="Your full name" />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <input type="email" className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="you@example.com" />
              </div>
              <div>
                <label className="text-sm font-medium">Message</label>
                <textarea rows={5} className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="How can we help?" />
              </div>
              <button className="mt-2 inline-flex items-center rounded-xl bg-brand-600 text-white px-5 py-3 font-medium hover:bg-brand-700 transition" type="button">Send</button>
            </form>
            <div className="card p-6">
              <p className="font-semibold">Head Office</p>
              <p className="text-sm text-gray-700 mt-2">New Delhi, India</p>
              <p className="text-sm text-gray-700 mt-1">Email: hello@iifs.in</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
