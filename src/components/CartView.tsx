import { useContext } from "react";
import { CartContext } from "../App";
import { Link } from "react-router-dom";

export default function CartView() {
    const { cartItems } = useContext(CartContext);
    return (
        <div className="max-w-4xl mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">Cart</h1>
            <div>
                <table className="table w-full bg-white shadow-md rounded-lg">
                    <thead className="text-black">
                        <tr className="bg-gray-200">
                            <th className="p-2">Id</th>
                            <th className="p-2">Course</th>
                            <th className="p-2">Price</th>
                            <th className="p-2">Teacher</th>
                            <th className="p-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cartItems.map(item => (
                            <tr key={item.courseId} className="border-b">
                                <td className="p-2">{item.courseId}</td>
                                <td className="p-2">
                                    <div className="course-info">
                                        <h2 className="font-semibold">{item.title}</h2>
                                        <p className="text-gray-600">{item.description}</p>
                                    </div>
                                </td>
                                <td className="p-2">${item.fees}</td>
                                <td className="p-2">{item.teacherName}</td>
                                <td className="p-2">
                                    <button className="btn btn-error">Remove</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="cart-actions">
                <Link to="/" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow-md transition duration-300 ease-in-out">
                    Continue Shopping
                </Link>
                <Link to="/home" className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded shadow-md transition duration-300 ease-in-out">
                    Enroll
                </Link>
            </div>
        </div>
    )
}

