import { useParams } from "react-router-dom";
import { products } from "../data/products";

const ProductDetail = () => {
  const { id } = useParams();

  const product = products.find((p) => p.id === Number(id));

  const relatedProducts = product
    ? products.filter(
        (item) => item.category === product.category && item.id !== product.id,
      )
    : [];

  if (!product) return <p className="pt-32 px-6">Product not found</p>;

  return (
    <div className="pt-32 px-6 md:px-20">
      <div className="grid md:grid-cols-2 gap-10">
        <img
          src={product.image}
          className="w-full h-[400px] object-cover rounded-xl"
        />

        <div>
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>

          <p className="text-gray-600 mb-6">{product.desc}</p>
         
         {relatedProducts.length > 0 &&(
           <div className="mt-16">
            <h2 className="text-2xl font-semibold mb-6">Related Products</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  id={item.id}
                  image={item.image}
                  title={item.title}
                  desc={item.desc}
                />
              ))}
            </div>
          </div>
         )}


          <a
            href="https://wa.me/923XXXXXXXXX"
            target="_blank"
            className="bg-green-500 text-white px-6 py-3 rounded-lg inline-block hover:bg-green-600 transition"
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
