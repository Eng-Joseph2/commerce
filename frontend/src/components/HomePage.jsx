import { useState } from "react";
import Header from "./Header";
import ProductDisplay from "./ProductDisplay";

const HomePage = () => {
  return (
    <div>
      <Header />
      <div className="flex px-32 justify-between py-24 shadow-md">
        <div>
          <h1 className="text-4xl font-semibold w-[370px]">
            Discover your <span className="text-yellow-300">Next</span> Favorite{" "}
            <span className="text-yellow-300">Book</span>
          </h1>
          <p className="mt-6 w-[390px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus a
            aspernatur fuga suscipit hic recusandae vero impedit minima quis
            quisquam.
          </p>
          <button className="mt-9 bg-yellow-400 px-4 py-2 text-white text-2xl rounded-lg">
            Book Now
          </button>
          <button className="bg-yellow-300 px-4 py-2 text-white rounded-lg ml-3">
            Discover your Book
          </button>
        </div>
        <img
          className="w-[300px] h-[300px] rounded-full"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPsJoFGnXrUtjn5PjDIbMi65RUOHlN1zcJEg&s"
          alt="Book cover"
        />
      </div>
      <ProductDisplay />
    </div>
  );
};

export default HomePage;
