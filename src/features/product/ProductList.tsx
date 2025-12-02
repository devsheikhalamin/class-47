import ProductCart from "./ProductCart";


const ProductList = () => {
    return (
        <div className="grid grid-cols-4 gap-2 p-3 w-full overflow-y-scroll">
            <ProductCart />
            <ProductCart />
            <ProductCart />
            <ProductCart />
            <ProductCart />
            <ProductCart />
            <ProductCart />
            <ProductCart />

        </div>);
}

export default ProductList;