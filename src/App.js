import "./css/style.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Offer from "./components/Offer";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";


function App() {


  return (
    <div className="App">
        <Header />
        <main className="main">
          <Hero />
          <Products />
          <Offer />
          <Gallery />
          <Footer />
        </main>
    </div>
  );
}

export default App;
