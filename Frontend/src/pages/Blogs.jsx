import Navbar from "../components/shared/Navbar";
import Footer from "../components/Footer";

const Blogs = () => {
  return (
    <>
      <Navbar />

      <section className="max-w-5xl mx-auto p-6 my-12">
        <h1 className="text-4xl font-bold mb-6">Talentoro Blog</h1>

        <p className="text-gray-700 text-lg leading-7">
          Explore insights, expert guidance, hiring strategies, and career
          advice curated by industry specialists. Our blog helps recruiters stay
          ahead of hiring trends and empowers professionals to grow their
          careers with confidence.
        </p>

        <div className="bg-gray-100 text-gray-500 p-10 rounded-lg mt-10 text-center text-lg">
          New articles and resources are coming soon. Stay tuned!
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Blogs;
