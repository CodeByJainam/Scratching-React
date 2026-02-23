import React from "react";
import { IoIosArrowBack } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa";

const App = () => {
  return (
    <>
      <div className=" border-2 h-screen w-screen bg-[#93C572]">
        <div className="  h-100 w-180 bg-white  justify-center justify-self-center mt-20">
          <div className=" flex items-center h-15 w-180 ">
            <IoIosArrowBack className="h-10 w-15" />
            <h2 className="font-bold">BACK TO ALL PLANTS</h2>
            <FaRegHeart className="h-8 w-8 ml-auto mr-4" />
          </div>
          <div className="flex  items-center h-85 w-180 ">
            <div className="h-full w-90">
              <img
                className="object-fit h-84 w-100"
                src="../public/image/plant.png"
                alt="Plant 1"
              />
            </div>
            <div className="h-full w-90  p-5">
              <h1 className="font-semibold text-2xl uppercase ">
                Classic Peace Lily
              </h1>
              <h2 className="uppercase ">Popular House Plant</h2>
              <h3 className="text-3xl font-semibold mt-5 mb-5">$18</h3>
              <span className="text-justify letter-spacing-0">
                Classic Peace Lily is a The Sensation Peace Lily, also known as
                Spathiphyllum Sensation, is a spectacular large peace lily
                variety that can grow up to 180cm tall.
              </span>
              <button className=" bg-transparent border-2 border-black text-black px-4 py-2  mt-5 mr-5">
                ADD TO CART
              </button>
              <button className="bg-transparent border-2 border-black text-black px-4 py-2 mt-5">
                WISHLIST
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
