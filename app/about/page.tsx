import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import SectionHeading from '../../components/SectionHeading';

export default function About() {
  return (
    <>
      <Navbar />
      <main>
        <section className="section pt-14">
          <SectionHeading title="About IIFS" subtitle="A national mission to make India future-ready." />
          <div className="prose prose-gray max-w-none">
            <p>
              IIFS is a new kind of institute built around projects, mentors, and real-world outcomes. Our model blends AI literacy, design thinking, and industry experience to create employable, innovative graduates at scale.
            </p>
            <p>
              We work with schools, universities, and state partners to build local hubs, train teachers, and deliver quality learning outcomes across India.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
