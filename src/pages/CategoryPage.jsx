import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const CategoryPage = () => {
  const { name } = useParams();

  const products = [
    { id: 1, category: "towels", title: "Soft Towel", price: 1200, image: "/p1.jpg" },
    { id: 2, category: "towels", title: "Luxury Towel", price: 1500, image: "/p2.jpg" },
    { id: 3, category: "fitted-sheets", title: "Cotton Sheet", price: 2500, image: "/p3.jpg" },
  ];

  const filteredProducts = products.filter(
    (item) => item.category === name
  );

  return (
    <div className="pt-32 px-4 md:px-10">

      <h1 className="text-3xl font-bold mb-8 capitalize">
        {name.replace("-", " ")}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            title={product.title}
            price={product.price}
            desc="Premium quality"
          />
        ))}

      </div>
    </div>
  );
};

export default CategoryPage;