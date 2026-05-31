const Contact = () => {
  return (
    <div className="pt-32 px-6 md:px-20">

      <h1 className="text-3xl font-bold mb-8">Contact Us</h1>

      <form className="space-y-4 max-w-lg">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          placeholder="Phone Number"
          className="w-full border p-3 rounded"
        />

        <textarea
          placeholder="Your Message / Product Inquiry"
          className="w-full border p-3 rounded h-32"
        ></textarea>

        <button className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition">
          Send Message
        </button>

      </form>

    </div>
  );
};

export default Contact;