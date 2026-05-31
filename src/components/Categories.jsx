import { Link } from "react-router-dom";
const Categories = () => {
  return (
    <section className="py-16 px-4 md:px-10 bg-gray-50">

      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Our Categories
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">


<Link to="/category/fitted-sheets">
  <div className="bg-white rounded-xl shadow overflow-hidden">
    <img src="/products/fitted1.jpg" className="h-40 w-full object-cover" />
    <h3 className="p-4 text-center font-semibold">Fitted Sheets</h3>
  </div>
</Link>


        <Link to="/category/Towels">
        <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
          <img src="/products/towel1.jpg" className="h-40 w-full object-cover" />
          <h3 className="p-4 text-center font-semibold">Towels</h3>
        </div>
        </Link>

       <Link to="/category/Bathrobes">
        <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
          <img src="/products/bathrobe1.jpg" className="h-40 w-full object-cover" />
          <h3 className="p-4 text-center font-semibold">Bathrobes</h3>
        </div>
       </Link>

<Link to="/category/Hosiery">

        <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
          <img src="/products/hosiery1.jpg" className="h-40 w-full object-cover" />
          <h3 className="p-4 text-center font-semibold">Hosiery</h3>
        </div>
</Link>

       <Link to="/category/Wovens Garments">
        <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
          <img src="/products/woven1.jpg" className="h-40 w-full object-cover" />
          <h3 className="p-4 text-center font-semibold">Wovens Garments</h3>
        </div>
       </Link>

      </div>
    </section>
  );
};

export default Categories;