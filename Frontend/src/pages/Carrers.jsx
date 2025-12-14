import Navbar from "../components/shared/Navbar";
import Footer from "../components/Footer";

const Careers = () => {
  return (
    <>
      <Navbar />

      <section className="max-w-5xl mx-auto p-6 my-12">
        <h1 className="text-4xl font-bold mb-6">Careers at Talentoro</h1>

        <p className="text-gray-700 text-lg leading-7">
          At Talentoro, we are building the future of hiring. Our team is
          committed to solving real-world recruitment challenges with products
          that are innovative, scalable, and impactful. We work with ownership,
          transparency, and a strong passion for helping people find meaningful
          work.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Why Work With Us?
        </h2>
        <ul className="list-disc pl-6 text-gray-700 leading-7 text-lg space-y-3">
          <li>Work with a mission-driven, fast-growing HR-tech startup.</li>
          <li>Opportunities to own large parts of the product lifecycle.</li>
          <li>Flexible work culture and a high-trust environment.</li>
          <li>Competitive compensation and performance growth paths.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">Open Positions</h2>
        <div className="space-y-4 text-gray-700">
          <div>
            <h3 className="font-semibold text-lg">Frontend Developer</h3>
            <p>React, Tailwind, State Management</p>
          </div>

          <div>
            <h3 className="font-semibold text-lg">Backend Developer</h3>
            <p>Node.js, MongoDB, API Architecture</p>
          </div>

          <div>
            <h3 className="font-semibold text-lg">UI/UX Designer</h3>
            <p>Figma, User Journey, Product Design</p>
          </div>

          <div>
            <h3 className="font-semibold text-lg">Marketing Intern</h3>
            <p>Social Media, Content Strategy, Branding</p>
          </div>
        </div>

        <p className="mt-10 text-lg text-gray-600">
          To apply, send your resume to{" "}
          <span className="text-blue-500 font-semibold">
            careers@talentoro.com
          </span>
        </p>
      </section>

      <Footer />
    </>
  );
};

export default Careers;
