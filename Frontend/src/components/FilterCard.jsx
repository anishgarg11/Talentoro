import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";

const filterData = [
  {
    filterType: "Location",
    array: ["Delhi NCR", "Banglore", "Hyderabad", "Pune", "Mumbai"],
  },
  {
    filterType: "Industry",
    array: ["Frontend Developer", "Backend Developer", "FullStack Developer"],
  },
  {
    filterType: "Salary",
    array: ["0-40k", "42-1Lakh", "1-5Lakh", ],
  },
  {
    filterType: "Experience",
    array: ["0-2 Years", "4-6 Years", "8-10 Years"],
  },
];
const FilterCard = () => {
  const [selectedValue, setSelectedValue] = useState("")
const dispatch = useDispatch()

  const changeHandler=(value)=>{
setSelectedValue(value)
  }
  useEffect(()=>{
   dispatch(setSearchedQuery(selectedValue))
  },[selectedValue])
  return (
    <div className="w-full bg-white p-3 rounded-md  border border-[#cf9903]">
      <h1 className="font-bold text-lg">Filter Jobs</h1>
      <hr className="mt-3" />
      <RadioGroup value={selectedValue} onValueChange={changeHandler}>
        {filterData.map((data, index) => (
          <div key={index} className="mb-5">
            <h1 className="font-bold text-lg">{data.filterType}</h1>
            {data.array.map((item, idx) => {
              const itemId = `id${index}-${idx}`
              return (
                <div key={index} className="flex items-center space-x-2 my-2">
                  <RadioGroupItem
                    value={item}
                    id={itemId}
                    className="data-[state=checked]:border-[#cf9903] data-[state=checked]:bg-[#cf9903] text-[#cf9903]"
                  />
                  <Label htmlFor={itemId}>{item}</Label>
                </div>
              );
            })}
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default FilterCard;
