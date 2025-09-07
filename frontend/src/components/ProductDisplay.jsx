import axios from "axios";
import { useState, useEffect } from "react";

const ProductDisplay = () => {
  const [data, setData] = useState([]);

  const handleRead = () => {
    axios
      .get("http://localhost:9000/product/readproduct")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    handleRead();
  }, []);

  return (
    <div className="flex px-32 space-x-10 py-7">
      {/* Categories */}
      <div className="space-y-10">
        <div className="flex text-2xl items-center">
          <input type="radio" />
          <h1 className="ml-2">Smartphones</h1>
        </div>
        <div className="flex text-2xl items-center">
          <input type="radio" />
          <h1 className="ml-2">Laptops</h1>
        </div>
        <div className="flex text-2xl items-center">
          <input type="radio" />
          <h1 className="ml-2">TV</h1>
        </div>
        <div className="flex text-2xl items-center">
          <input type="radio" />
          <h1 className="ml-2">Desktop</h1>
        </div>
      </div>

      {/* Products */}
      <div className="grid grid-cols-4 space-x-6">
        {data.map((e) => (
          <div key={e.id} className="w-[250px] h-[350px] shadow-md">
            <img
              className="w-[330px] h-[250px] px-3 py-3"
              src={`http://localhost:9000/images/${e.image}`}
              alt={e.name}
            />
            <div className="flex px-3 space-x-2">
              <h1>{e.name}</h1>
              <h2>{e.des}</h2>
            </div>
            <div className="flex px-3 justify-between mt-5">
              <h1 className="mt-2">${e.price}</h1>
              <i className="fa-solid fa-shopping-cart border-2 border-yellow-300 w-20 h-10 text-xl bg-yellow-300 text-white rounded-lg flex items-center justify-center"></i>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductDisplay;
