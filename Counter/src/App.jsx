import React from "react";
import { useState } from "react";

const App = () => {
  const [value, setvalue] = useState(0);
  return (
    <div className="border-black border-2 h-screen w-full  ">
      <h1 className="text-4xl font-bold justify-center items-center flex mt-50">
        Counter
      </h1>
      <h2 className="text-5xl font-bold justify-center items-center flex mt-10 mb-10">
        {value}
      </h2>
      <div className="flex items-center justify-center gap-5 ">
        <button
          className="bg-red-500 text-white px-4 py-2 rounded-md hover:cursor-pointer "
          onClick={() => setvalue(value - 1)}
        >
          {" "}
          Decrement{" "}
        </button>
        <button
          className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:cursor-pointer "
          onClick={() => setvalue(0)}
        >
          {" "}
          Reset{" "}
        </button>
        <button
          className="bg-green-500 text-white px-4 py-2 rounded-md hover:cursor-pointer "
          onClick={() => setvalue(value + 1)}
        >
          {" "}
          Increment{" "}
        </button>
      </div>
    </div>
  );
};

export default App;
