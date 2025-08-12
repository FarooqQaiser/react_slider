import { useEffect, useState } from "react";
import "./App.css";
import a from "./assets/a.jpg";
import b from "./assets/b.jpg";
import c from "./assets/c.jpg";
import d from "./assets/d.jpg";

function App() {
  const imagesArray = [a, b, c, d];
  const [currewntIndex, setCurrewntIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrewntIndex((prevIndex) =>
        prevIndex === imagesArray.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(timer);
  });

  return (
    <>
      <div className="w-full h-screen flex items-center">
        <div className="w-full max-w-2xl mx-auto overflow-hidden rounded-lg shadow-lg">
          <img
            src={imagesArray[currewntIndex]}
            alt={`image${currewntIndex}`}
            className="w-full h-64 object-cover transition-all duration-700 ease-in-out"
          />
          <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {imagesArray.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full ${
                  currewntIndex === index ? "bg-gray-300" : "bg-gray-500"
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
