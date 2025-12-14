import { Search } from "lucide-react";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
      className="text-center py-5"
    >
      <div className="flex flex-col gap-5 max-w-3xl mx-auto">
        <span className="mx-auto px-4 py-2 rounded-full bg-gray-100 text-[#cf9903] font-medium">
          India’s Leading Job Portal
        </span>

        <h1 className="text-5xl md:text-5xl leading-tight font-bold">
          Find, Apply & <br />
          Secure Your <span className="text-[#cf9903]">Dream Job</span>
        </h1>

        <p className="text-sm md:text-base max-w-2xl mx-auto">
          Discover thousands of opportunities across top companies. Whether
          you’re a fresher or an experienced professional, the right job is just
          a search away. Start your journey to a better career today.
        </p>

        <div className="flex w-full shadow-lg border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto h-13">
          <input
            type="text"
            placeholder="Search jobs, roles or companies..."
            onChange={(e) => setQuery(e.target.value)}
            className="outline-none border-none w-full text-md"
          />
          <Button
            onClick={searchJobHandler}
            className="rounded-r-full h-full px-6 bg-[#cf9903]"
          >
            <Search className="h-5 w-5 text-white" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default HeroSection;
