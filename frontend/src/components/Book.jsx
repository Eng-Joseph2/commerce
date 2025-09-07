import { useState, useEffect } from "react";
import axios from "axios";
import Dash from "./Dahbord";
import { NavLink } from "react-router-dom";

const Book = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:9000/product/readproduct")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  const DeletePost = (id) => {
    axios.delete(`http://localhost:9000/product/deleteproduct${id}`);
    alert("Sucess Delete");
  };

  return (
    <div className="flex space-x-72">
      <Dash className="w-1/4" />

      <div className="w-3/4 px-10 py-5 overflow-x-auto">
        <h1 className="text-xl font-bold mb-5">Book List</h1>

        <div className="overflow-hidden rounded-lg border border-gray-300 shadow-lg">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left text-gray-700">#</th>
                <th className="px-4 py-2 text-left text-gray-700">Image</th>
                <th className="px-4 py-2 text-left text-gray-700">
                  Product Name
                </th>
                <th className="px-4 py-2 text-left text-gray-700">Quantity</th>
                <th className="px-4 py-2 text-left text-gray-700">Price</th>
                <th className="px-4 py-2 text-left text-gray-700">Status</th>
                <th className="px-4 py-2 text-left text-gray-700">Action</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200 text-sm">
              {data.length === 0 ? (
                <tr className="text-center">
                  <td colSpan="7" className="px-4 py-2">
                    No data available
                  </td>
                </tr>
              ) : (
                data.map((item, index) => (
                  <tr key={item.id} className="hover:bg-gray-50 text-center">
                    <td className="px-4 py-2">{index + 1}</td>
                    <td className="px-4 py-2">
                      <img
                        src={`http://localhost:9000/images/${item.image}`}
                        alt={item.name}
                        className="w-16 h-16 object-cover mx-auto rounded"
                      />
                    </td>
                    <td className="px-4 py-2">{item.name}</td>
                    <td className="px-4 py-2">{item.quantity}</td>
                    <td className="px-4 py-2">${item.price}</td>
                    <td className="px-4 py-2">
                      <span
                        className={`px-3 py-1 rounded-full text-white ${
                          item.status === "available"
                            ? "bg-green-500"
                            : "bg-red-500"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-2 space-x-2">
                      <NavLink to="/upbook">
                        {" "}
                        <i className="fa-solid text-2xl fa-edit cursor-pointer text-yellow-500"></i>{" "}
                      </NavLink>
                      <i
                        onClick={DeletePost}
                        className="fa-solid fa-trash text-2xl cursor-pointer text-red-500"
                      ></i>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Book;
