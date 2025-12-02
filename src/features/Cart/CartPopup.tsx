import CartItem from "./CartItem";
import { FaDeleteLeft } from "react-icons/fa6";


function CartPopup() {
    return (
        <div className="w-full h-screen fixed top-0 left-0 bg-white/30 backdrop-blur-md z-10 flex justify-center items-start ">
            <div className="w-[650px] overflow-hidden p-0.5 bg-white rounded-md mt-[60px] border relative">
                <FaDeleteLeft className="absolute top-2.5 right-2.5 cursor-pointer text-xl " />
                <h2 className="text-center text-2xl font-bold py-3.5">Your Carts</h2>



                <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                    <div className="text-[14px] h-[120px] flex items-center justify-center">
                        <p className="text-[16px] text-violet-600">No item found</p>
                    </div>
                    <div className="h-[220px] overflow-y-scroll">
                        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                <tr>
                                    <th scope="col" className="px-6 py-3">
                                        Product name
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        price
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Quantity
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Total
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Delete
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <CartItem />
                                <CartItem />
                                <CartItem />
                                <CartItem />
                                <CartItem />
                                <CartItem />

                            </tbody>
                        </table>
                    </div>
                    <div className="px-3 py-5 border-t border-gray-300 flex justify-between items-center">
                        <strong>Total: $500</strong>
                        <button type="button" className="text-gray-900 bg-gradient-to-r from-lime-200 via-lime-400 to-lime-500 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-lime-300 cursor-pointer dark:focus:ring-lime-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Checkout</button>
                    </div>
                </div>



            </div>
        </div>
    )
}

export default CartPopup;







































// <table classNameName="w-full">
//     <tr>
//         <td>hello</td>
//         <td>hello</td>
//         <td>hello</td>
//         <td>hello</td>
//         <td>hello</td>
//     </tr>
// </table>