import { Link } from "react-router-dom";
const ProductCard = ({ id ,image, title, price, desc }) => {
  return (
    <div className="bg-white shadow rounded-xl overflow-hidden hover:shadow-lg transition">

      {/* <img
        src={image}
        className="w-full h-60 object-cover"
        alt={title}
      /> */}

<Link to={`/product/${id}`}>
  <img src={image} className="w-full h-60 object-cover" />
</Link>


      <div className="p-4">
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-gray-600 text-sm">{desc}</p>

        <button className="mt-3 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition">
  Order Now
</button>
      </div>

    </div>
  );
};

export default ProductCard;