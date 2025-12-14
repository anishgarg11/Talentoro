import React, { useState } from "react";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/Footer";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";

const Contact = () => {
  const [input, setInput] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const changeHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8000/api/contact/send",
        input
      );

      if (res.data.success) {
        toast.success("Your message has been sent!");
        setInput({ name: "", email: "", phone: "", message: "" });
      }
    } catch (error) {
      toast.error("Something went wrong!");
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-xl mx-auto my-12 p-6 bg-white shadow rounded-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Contact Us</h1>

        <form onSubmit={submitHandler} className="space-y-5">
          <div>
            <label className="font-medium">Full Name</label>
            <Input
              name="name"
              value={input.name}
              onChange={changeHandler}
              required
            />
          </div>

          <div>
            <label className="font-medium">Email</label>
            <Input
              name="email"
              type="email"
              value={input.email}
              onChange={changeHandler}
              required
            />
          </div>

          <div>
            <label className="font-medium">Phone</label>
            <Input
              name="phone"
              type="text"
              value={input.phone}
              onChange={changeHandler}
            />
          </div>

          <div>
            <label className="font-medium">Message</label>
            <Textarea
              name="message"
              rows="5"
              value={input.message}
              onChange={changeHandler}
              required
            />
          </div>

          <Button className="w-full bg-[#f1bb08]" type="submit">
            Send Message
          </Button>
        </form>
      </div>

      <Footer />
    </>
  );
};

export default Contact;
