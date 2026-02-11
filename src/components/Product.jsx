
import star from "./../assets/img/star.svg";
import heart from "./../assets/img/heart.svg";

import { useState } from "react";

const Product = ( { key, product }) => {
    const {id, img, title, rating, price, category } = product;

    const [count, increaseCount] = useState(0);

    const addToCart = () => {
        increaseCount(1);
    };

    return (
        <div className="product">
            <div className="product-image"><img src={img} className="product-image__img"/></div>
            <div className="product-info">
                <h2 className="product-info__title">{title}</h2>
                <p className="product-info__rating"><img src={star} alt="star" className="star"/> {rating} • <span className="category">{category}</span></p>
                <h3 className="product-info__price">{price}</h3>
            </div>
            <div className="product-controls">
                <button className="btn" onClick={addToCart}>add to cart</button>
                <button className="btn btn-heart"><img src={heart}/></button>
            </div>
        </div>
    );
}
 
export default Product;