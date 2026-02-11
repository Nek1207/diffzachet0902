import { useState } from "react";

import data from "./../data";

import Product from "./Product";
import SearchBar from "./SearchBar";



const Products = ( ) => {

    const [inStockOnly, setInStockOnly] = useState(false);
    const [showDog, setShowDog] = useState(true);
    const [showCat, setShowCat] = useState(true);
    const [showBird, setShowBird] = useState(true);

    const filtered = data.filter( (product) => {
        const matchText = product.title.toLowerCase();
            // .includes(filterText.toLowerCase());

        const matchStock = !inStockOnly || product.stocked;

        

        const matchCategory =
            (!showDog && !showCat && !showBird) ||
            (product.category === "dog" && showDog) ||
            (product.category === "cat" && showCat) ||
            (product.category === "bird" && showBird);

        console.log("matchStock ", matchStock);
        console.log("matchCategory ", matchCategory);
        return matchText && matchStock && matchCategory;
    
    });

    
    const grouped = filtered.reduce((acc, product) => {
        acc[product.category] ??= [];
        acc[product.category].push(product);
        return acc;
    }, {});


    const products = filtered.map((product) => {
        return <Product
            // addToCart={addToCart}
            product={product}
            key={product.id}
        />
    });


    return (
        <section className="products">
            <div className="container">
                <div className="products__top">
                    <h1 className="products__top-title">Pet Foodies</h1>
                    <SearchBar
                        inStockOnly={inStockOnly}
                        setInStockOnly={setInStockOnly}
                        showDog={showDog}
                        setShowDog={setShowDog}
                        showCat={showCat}
                        setShowCat={setShowCat}
                        showBird={showBird}
                        setShowBird={setShowBird}
                    />
                    <button className="btn btn-products" onClick={() => {
                        setShowDog(true);
                        setShowCat(true);
                        setShowBird(true);
                        setInStockOnly(false);
                    }}>SHOP ALL →</button>
                </div>
                <div className="products__catalog">
                    {products}

                </div>
            </div>
        </section>
    );
}
 
export default Products;