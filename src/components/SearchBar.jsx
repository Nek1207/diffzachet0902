

const SearchBar = (
    inStockOnly, 
    setInStockOnly,
    showDog,
    setShowDog,
    showCat,
    setShowCat,
    showBird,
    setShowBird
) => {
    return (
        <div className="products__top-categories">
            <label>All <input type="checkbox" checked={inStockOnly} onChange={(element) => setInStockOnly(element.target.value)} id="all" /></label>
            <label>Cat <input type="checkbox" checked={showCat} onChange={(element) => setShowCat(element.target.value)} id="cat" /></label>
            <label>Dog <input type="checkbox" checked={showDog} onChange={(element) => setShowDog(element.target.value)} id="dog" /></label>
            <label>Bird <input type="checkbox" checked={showBird} onChange={(element) => setShowBird(element.target.value)} id="bird" /></label>
        </div>
    );
};
 
export default SearchBar;