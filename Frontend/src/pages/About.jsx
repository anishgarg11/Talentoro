import Navbar from "../components/shared/Navbar";
import Footer from "../components/Footer";

const AboutUs = () => {
  return (
    <>
      <Navbar />

      <section className="max-w-5xl mx-auto p-6 my-12">
        <h1 className="text-4xl font-bold mb-6">About Talentoro</h1>

        <p className="text-gray-700 leading-7 text-lg">
          Talentoro is a next-generation hiring platform designed to bridge the
          gap between exceptional talent and forward-thinking organizations.
          Built on simplicity, intelligence, and speed, our platform enables
          recruiters to source, evaluate, and hire candidates more efficiently
          than ever before.
        </p>

        <p className="text-gray-700 leading-7 text-lg mt-4">
          Job seekers rely on Talentoro to find meaningful work, while companies
          use our tools to streamline recruitment, strengthen employer branding,
          and build high-performing teams. Our goal is to transform the hiring
          ecosystem with transparency, personalization, and technology-driven
          insights.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">Our Mission</h2>
        <p className="text-gray-700 leading-7 text-lg">
          To empower individuals and organizations by delivering seamless hiring
          experiences that unlock potential and opportunity.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">Our Vision</h2>
        <p className="text-gray-700 leading-7 text-lg">
          To become India’s most trusted and efficient employment ecosystem,
          connecting millions of professionals to life-changing career
          opportunities.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">What We Stand For</h2>
        <ul className="list-disc pl-6 space-y-3 text-gray-700 leading-7 text-lg">
          <li>Innovation that drives simplicity and clarity.</li>
          <li>Fair hiring practices and equal opportunity for everyone.</li>
          <li>Data-backed decisions that make recruitment smarter.</li>
          <li>Long-term partnerships with job seekers and companies.</li>
        </ul>
      </section>

      <Footer />
    </>
  );
};

export default AboutUs;
