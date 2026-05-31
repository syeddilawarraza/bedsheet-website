const Footer = () => {
  return (
    <footer className="bg-black text-white mt-20">

      <div className="grid md:grid-cols-3 gap-8 px-6 md:px-20 py-10">

        <div>
          <h2 className="text-xl font-bold mb-2">MJSTextile</h2>
          <p className="text-gray-400 text-sm">
            Premium bedsheets, towels, bathrobes & garments.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1 text-gray-400 text-sm">
            <li>Home</li>
            <li>Products</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Contact</h3>
          <p className="text-gray-400 text-sm">
            WhatsApp: 03XXXXXXXXX
          </p>
        </div>

      </div>

      <div className="text-center py-4 border-t border-gray-700 text-gray-500 text-sm">
        © 2026 MJSTextile. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;