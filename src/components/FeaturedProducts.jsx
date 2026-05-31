import ProductCard from "./ProductCard";
import imagebed from '../assets/imagebed.jpg'
import comfort1 from '../assets/comfort1.jpg'
import bedsheet1 from '../assets/bedsheet1.jpg'
import luxurybed from '../assets/luxurybed.jpg'
import luxurybed2 from '../assets/luxurybed2.jpg'

const FeaturedProducts = () => {
  return (
    // <section className="py-16 px-4 md:px-10">
<section id="products" className="py-16 px-4 md:px-10">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Featured Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

        <ProductCard
          image={luxurybed2}
          title="Luxury Bedsheet"
          desc="Soft cotton premium quality"
          price="2500"
        />

        <ProductCard
        image={comfort1}
          title="Royal Comforter"
          desc="Warm & cozy winter set"
          price="4000"
        />

        <ProductCard
          image={luxurybed}
          title="Pillow Cover Set"
          desc="Soft printed design"
          price="800"
        />

        <ProductCard
          image={bedsheet1}
          title="Designer Bedsheet"
          desc="Elegant modern pattern"
          price="3200"
        />

      </div>
    </section>
  );
};

export default FeaturedProducts;