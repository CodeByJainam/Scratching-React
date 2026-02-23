import { useState } from "react";
import Fiction from "./components/Fiction";
import NonFiction from "./components/NonFiction";

function App() {
  const [showNonFiction, setShowNonFiction] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="font-bold text-4xl text-center mt-5">
        Mini Book Store
      </h1>

      <button
        onClick={() => setShowNonFiction(!showNonFiction)}
        className="bg-black text-white rounded mt-5 mb-5 h-8 w-48 hover:cursor-pointer"
      >
        {showNonFiction ? "Show Fiction Books" : "Show Non-Fiction Books"}
      </button>

      {showNonFiction ? <NonFiction /> : <Fiction />}
    </div>
  );
}

export default App;
