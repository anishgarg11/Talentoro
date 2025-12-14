import Navbar from "../components/shared/Navbar";
import Footer from "../components/Footer";

const Press = () => {
  return (
    <>
      <Navbar />

      <section className="max-w-5xl mx-auto p-6 my-12">
        <h1 className="text-4xl font-bold mb-6">Press & Media</h1>

        <p className="text-gray-700 text-lg leading-7">
          Talentoro is transforming how companies hire and how professionals
          discover new opportunities. Our team works closely with media partners
          to share updates, product innovations, and industry insights.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">
          Media & Partnership Inquiries
        </h2>
        <p className="text-gray-700 text-lg">
          For press releases, interviews, speaker opportunities, or brand assets
          please reach out to us at:
        </p>

        <p className="mt-4 text-blue-500 font-semibold text-lg">
          press@talentoro.com
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">Press Resources</h2>
        <ul className="list-disc pl-6 space-y-3 text-gray-700 leading-7 text-lg">
          <li>Company overview & mission</li>
          <li>Brand guidelines & logos</li>
          <li>Founders’ profiles</li>
          <li>Product announcements</li>
        </ul>

        <div className="mt-10 bg-gray-100 p-8 rounded-lg text-gray-600 text-center text-lg">
          Our media kit will be available soon.
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Press;
