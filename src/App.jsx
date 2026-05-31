// import Categories from './components/Categories'
// import FeaturedProducts from './components/FeaturedProducts'
// import Hero from './components/Hero'
// import  MyNavbar from './components/MyNavbar'
// function App() {

//   return (
//      <>
//      <MyNavbar/>
//      <Hero/>
//      <Categories/>
//      <FeaturedProducts/>
//      </>
//   )
// }

// export default App

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import MyNavbar from "./components/MyNavbar";
import Contact from "./pages/Contact";
import WhatsAppButton from "./components/WhatsAppButton";
import About from "./pages/About";
import ProductDetail from "./pages/ProductDetail";
import Footer from "./components/Footer";
function App() {
  return (
    <>
      <MyNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:name" element={<CategoryPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer/>
      <WhatsAppButton />
    </>
  );
}

export default App;
