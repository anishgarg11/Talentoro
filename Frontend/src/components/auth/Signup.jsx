import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import axios from "axios";
import { USER_API_END_POINT } from "../../utils/constant.js";
import { Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";

const Signup = () => {
  const { loading, user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();

  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
    file: "",
  });

  const navigate = useNavigate();

  const changeEventHandler = (e) => {
    const { name, value } = e.target;

    // ✅ Only allow numbers for phoneNumber
    if (name === "phoneNumber") {
      const numericValue = value.replace(/\D/g, ""); // Remove non-digits
      setInput({ ...input, [name]: numericValue });
    } else {
      setInput({ ...input, [name]: value });
    }
  };
  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // ❌ Reject anything that is NOT jpeg/jpg
    if (
      file.type !== "image/jpeg" &&
      file.type !== "image/jpg" &&
      file.type !== "image/png"
    ) {
      toast("Only JPG, JPEG or PNG images are allowed.");
      e.target.value = "";
      return;
    }

    // Max 1MB size limit
    const maxSize = 1 * 1024 * 1024;
    if (file.size >= maxSize) {
      toast("Image size must be less than or equal to 1 MB.");
      e.target.value = "";
      return;
    }

    setInput({ ...input, file });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const { fullname, phoneNumber, email, password, role } = input;
    // Empty field validaton
    if (!fullname || !phoneNumber || !email || !password || !role) {
      toast("All fields are required!");
      return;
    }

    // Password Validation using regex
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

    if (!passwordRegex.test(password)) {
      toast(
        "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character."
      );
      return;
    }

    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password);
    formData.append("role", input.role);
    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      dispatch(setLoading(true));

      const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        toast.success(res.data.message || "Signup Successfully");
        navigate("/login");
      } else {
        toast.error(res.data?.message || "Signup failed!");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong!");
    } finally {
      dispatch(setLoading(false));
    }

    // console.log("Form submitted:", input);
  };
 useEffect(()=>{
    if(user){
      navigate("/")
    }
  })
  return (
    <div>
      <Navbar />
      <div className="flex items-center justify-center max-w-2xl mx-auto">
        <form
          onSubmit={submitHandler}
          className="w-full border border-gray-200 rounded-md p-6 my-10 shadow-sm"
        >
          <h1 className="font-bold text-2xl mb-6 text-center">Sign Up</h1>

          <div className="my-4">
            <Label className="block mb-2">Full Name</Label>
            <Input
              type="text"
              value={input.fullname}
              name="fullname"
              onChange={changeEventHandler}
              placeholder="Enter Full Name"
            />
          </div>

          <div className="my-4">
            <Label className="block mb-2">Phone Number</Label>
            <Input
              type="tel"
              value={input.phoneNumber}
              name="phoneNumber"
              onChange={changeEventHandler}
              placeholder="Enter Phone Number"
              maxLength={10}
            />
          </div>

          <div className="my-4">
            <Label className="block mb-2">Email</Label>
            <Input
              type="email"
              value={input.email.toLowerCase()}
              name="email"
              onChange={changeEventHandler}
              placeholder="xxxxx@gmail.com"
            />
          </div>

          <div className="my-4">
            <Label className="block mb-2">Password</Label>
            <Input
              type="password"
              value={input.password}
              name="password"
              onChange={changeEventHandler}
              placeholder="Enter Password"
            />
            <p className="text-sm text-gray-500 mt-1">
              Password must contain uppercase, lowercase, number & special
              character
            </p>
          </div>

          <div className="my-5">
            <Label className="block mb-3"></Label>
            <RadioGroup className="flex gap-6">
              <div className="flex items-center space-x-2">
                <Input
                  type="radio"
                  name="role"
                  checked={input.role === "recruiter"}
                  onChange={changeEventHandler}
                  value="recruiter"
                  className="cursor-pointer"
                />
                <Label htmlFor="r1">Recruiter</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Input
                  type="radio"
                  name="role"
                  value="student"
                  checked={input.role === "student"}
                  onChange={changeEventHandler}
                  className="cursor-pointer"
                />
                <Label htmlFor="r2">Student</Label>
              </div>
            </RadioGroup>
            <div className="flex items-center gap-2">
              <Label>Profile</Label>
              <Input
                accept="image/jpeg, image/jpg, image/png"
                type="file"
                onChange={changeFileHandler}
                className="cursor-pointer"
              />
            </div>
          </div>

          {loading ? (
            <Button className="w-full my-4">
              <Loader2 className="mr-2 h-4 m-4 animate-spin" />
              Please wait
            </Button>
          ) : (
            <Button type="submit" className="w-full mt-4 bg-[#f7b80a]">
              Signup
            </Button>
          )}
          <span>
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600">
              Login
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
};
export default Signup;
