import { FaHeartPulse } from "react-icons/fa6";

function ProductDetailsPopup() {
    return (
        <div className="w-full h-screen fixed top-0 left-0 bg-white/30 backdrop-blur-md z-10 flex justify-center items-start ">
            <div className="w-[650px] overflow-hidden p-0.5 bg-white rounded-md mt-[60px] border border-theme flex">
                <div className="w-[calc(100%-175px)] p-3">
                    <h3 className="text-2xl font-bold">Printer Presentation Press</h3>
                    <span className="text-[13px]">Comedy/Drama</span>
                    <p className="text-[16px] text-gray-600">When I Feel Alone is a deeply introspective story that explores themes of isolation, connection, and healing. Through the protagonist's journey, readers are reminded of the importance of reaching out and finding.</p>
                    <div className="flex justify-start gap-6 mt-5">
                        <button className="bg-theme py-3 px-7 h-12 text-[18px] rounded-md dark:text-white flex items-center cursor-pointer">
                            $140 | Add to cart
                        </button>
                        <button className="border-2 h-12 w-12 rounded-md text-theme flex items-center justify-center cursor-pointer">
                            <FaHeartPulse />
                        </button>
                        <button className="w-[120px] px-4 bg-purple-500 rounded-md text-[18px]">
                            close
                        </button>
                    </div>
                </div>
                <div className="w-[175px]">
                    <img className="w-full" src="./images/book.jpg" alt="image" />
                </div>
            </div>
        </div>
    );

}

export default ProductDetailsPopup;