import React from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@radix-ui/react-popover";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "../ui/button";
import { LogOut, User } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";
import { USER_API_END_POINT } from "@/utils/constant";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };
  return (
    <div className="bg-white shadow-sm">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4">
        <div>
          <h1 className="text-2xl font-bold">
            <NavLink to="/">
              <span className="text-[#D4AF37]">Talentoro</span>
            </NavLink>
          </h1>
        </div>
        <div className="flex items-center gap-10">
          <ul className="flex font-medium items-center gap-5">
            {
              user && user.role === "recruiter" ? (
                <>
              <li><Link to="/admin/companies">Companies</Link></li>
            <li><Link to="/admin/jobs">Jobs</Link></li>
                </>
              ) : (
                <>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/jobs">Jobs</Link></li>
            <li><Link to="/browse">Browse</Link></li>            
                </>
              )
            }
          </ul>

          {!user ? (
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="outline" className="hover:bg-[#fde6a8]">
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-[#cf9903] hover:bg-[#ddbd63]">
                  Signup
                </Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer border border-[#cf9903]">
                  <AvatarImage
                    src={user?.profile?.profilePhoto}
                    alt="@shadcn"
                  />
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="w-64 p-6">
                <div>
                  <div className="flex items-center gap-3 border-b pb-3 mb-3">
                    <Avatar className="cursor-pointer">
                      <AvatarImage
                        src={user?.profile.profilePhoto}
                        alt="@shadcn"
                      />
                    </Avatar>
                    <div>
                      <h4 className="font-medium text-gray-600">
                        {user?.fullname}
                      </h4>
                      <p className="text-sm text-gray-500">{user?.bio}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col my-2 text-gray-600">
                  {
                    user && user.role === "student" &&(
                  <div className="flex w-fit items-center gap-2 cursor-pointer">
                    <User className="text-gray-700 " />
                    <Button variant="link" className="justify-start w-full">
                      <Link to="/profile">View Profile</Link>
                    </Button>
                  </div>

                    ) 
                  }
                  <div className="flex w-fit items-center gap-2 cursor-pointer">
                    <LogOut className="text-gray-700" />
                    <Button
                      onClick={logoutHandler}
                      variant="link"
                      className="justify-start w-full text-[#cf9903]"
                    >
                      Logout
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
