import React from "react";
import { Link } from "react-router-dom";
import bigLogo from "../assets/big-logo.png";

interface HomeProps {
  darkMode: boolean;
}

const Home: React.FC<HomeProps> = ({ darkMode }) => {
  return (
    <div
      id="home"
      className="flex flex-col items-center justify-center text-center min-h-screen px-4 py-10 mb-0"
    >
      <img
        src={bigLogo}
        alt="Big Logo"
        className="-mt-20 mb-0 w-4/5 md:w-3/5 lg:w-2/5 max-w-[900px] h-auto mx-auto transition-all duration-300"
        style={{ filter: darkMode ? "invert(1)" : "invert(0)" }}
      />
      <h2 className="text-2xl sm:text-3xl md:text-5xl -mt-20 mb-0">
        Welcome to <span style={{ color: "#6334B9" }}>Amoha Codes</span>
      </h2>
      <span className="font-ibarra text-base sm:text-lg md:text-2xl text-gray-600 dark:text-gray-300 mt-0">
        "Empowering Dreams Through Education"
      </span>
      <Link
        to="/practice"
        className="px-6 py-3 font-semibold rounded-lg shadow-lg hover:shadow-xl transition duration-300 mt-8"
        style={{
          backgroundColor: "#6334B9",
          color: "#fff",
        }}
      >
        Start Learning
      </Link>

     
    </div>
  );
};

export default Home;
