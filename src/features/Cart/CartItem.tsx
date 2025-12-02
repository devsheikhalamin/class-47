import { RiDeleteBin6Line } from "react-icons/ri";


const CartItem = () => {
    return (
        <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
            <td scope="row" className="px-6 py-4  text-gray-900 whitespace-nowrap dark:text-white">
                Apple MacBook Pro 17"
            </td>
            <td className="px-6 py-4">
                $500
            </td>
            <td className="px-6 py-4">
                Laptop
            </td>
            <td className="px-6 py-4 text-[15px]">
                $1000
            </td>
            <td className="px-6 py-4 text-[20px]">
                <button type="button" className="text-white cursor-pointer bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 font-medium rounded-lg text-sm px-2.5 py-2.5 text-center me-2 mb-2">
                    <RiDeleteBin6Line />
                </button>

            </td>
        </tr>
    );
}

export default CartItem;