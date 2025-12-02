import { FaStarOfDavid } from "react-icons/fa6";
import { FaHeartPulse } from "react-icons/fa6";
// import ProductDetailsPopup from "./ProductDetailsPopup";

const ProductCart = () => {
    return (
        <div className="border border-gray-300 p-2.5 rounded-md">
            <img className="" src="./images/bbb.jpg" alt="image" />
            <h4 className="text-[18px] dark:text-white">Once Upon a Time.... in Hollywood</h4>
            <span className="text-[14px] dark:text-white">Comedy/Drama</span>
            <div className="flex gap-x-2.5 mt-1.5">
                <FaStarOfDavid className="text-[18px] text-theme" />
                <FaStarOfDavid className="text-[18px] text-theme" />
                <FaStarOfDavid className="text-[18px] text-theme" />
                <FaStarOfDavid className="text-[18px] text-theme" />
                <FaStarOfDavid className="text-[18px] text-theme" />
            </div>
            <div className="flex justify-start gap-10 mt-2">
                <button className="bg-theme py-3 px-7 h-12 text-[18px]  rounded-md dark:text-white flex items-center cursor-pointer">
                    $140 | Add to cart
                </button>
                <button className="border-2 h-12 w-12 rounded-md text-theme flex items-center justify-center cursor-pointer">
                    <FaHeartPulse />
                </button>
            </div>
            {/* <ProductDetailsPopup /> */}

        </div>
    );
}

export default ProductCart;