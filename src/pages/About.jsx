import luxurybed3 from '../assets/luxurybed3.jpg'
const About = () => {
  return (
    <div className="pt-32 px-6 md:px-20">

      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-bold mb-6 text-center">
        About MJSTextile
      </h1>

      {/* Intro */}
      <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
        We are a premium textile brand dedicated to delivering high-quality home
        and fashion fabrics that bring comfort, style, and durability together.
      </p>

      {/* Story Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center">

        {/* Left Text */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Our Story
          </h2>

          <p className="text-gray-600 mb-4">
            MJSTextile started with a simple vision — to provide premium quality
            bedsheets, towels, and garments that people can trust. From small
            scale production to a growing textile brand, our journey is built on
            quality and customer satisfaction.
          </p>

          <p className="text-gray-600">
            Today, we serve customers with a wide range of products including
            fitted sheets, towels, bathrobes, hosiery, and woven garments.
            Our focus is always on comfort, durability, and modern design.
          </p>
        </div>

        {/* Right Image */}
        <div>
          <img
            src={luxurybed3}
            alt="About MJSTextile"
            className="rounded-xl shadow-lg object-cover w-full h-[400px]"
          />
        </div>

      </div>

      {/* Values Section */}
      <div className="mt-16 text-center">

        <h2 className="text-2xl font-semibold mb-6">
          Our Values
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="p-6 bg-gray-100 rounded-xl">
            <h3 className="font-bold mb-2">Quality</h3>
            <p className="text-gray-600 text-sm">
              We never compromise on fabric quality.
            </p>
          </div>

          <div className="p-6 bg-gray-100 rounded-xl">
            <h3 className="font-bold mb-2">Trust</h3>
            <p className="text-gray-600 text-sm">
              Building long-term relationships with customers.
            </p>
          </div>

          <div className="p-6 bg-gray-100 rounded-xl">
            <h3 className="font-bold mb-2">Innovation</h3>
            <p className="text-gray-600 text-sm">
              Modern designs with traditional excellence.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default About;