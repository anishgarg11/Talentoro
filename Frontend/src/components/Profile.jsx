import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Contact, Mail, Pen } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "./ui/label";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAppliedJobs";

// const skills = [
//   "Html",
//   "css",
//   "JavaScript",
//   "React",
//   "Node",
//   "Express",
//   "Data Science",
// ];

const isResume = true;

const Profile = () => {
  useGetAppliedJobs()
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);
  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto bg-white border border-[#cf9903] shadow-xl rounded-2xl my-5 p-8">
        <div className="flex justify-between">
          <div className="flex items-center gap-4">
            <Avatar className={"h-24 w-24 border border-[#f8b806]"}>
              <AvatarImage src={user?.profile?.profilePhoto}/>
            </Avatar>
            <div>
              <h1 className="font-medium text-xl">{user?.fullname}</h1>
              <p>{user?.profile?.bio}</p>
            </div>
          </div>
          <Button
            onClick={() => setOpen(true)}
            className="text-rigt"
            variant="outline"
          >
            <UpdateProfileDialog open={open} setOpen={setOpen} />
            <Pen className="text-[#f8b806]" />
          </Button>
        </div>
        <div className="my-5">
          <div className="flex items-center gap-3 my-2">
            <Mail className="text-[#f8b806]"/>
            <span>{user?.email}</span>
          </div>
          <div className="flex items-center gap-3 my-2">
            <Contact className="text-[#f8b806]"/>
            <span>{user?.phoneNumber}</span>
          </div>
          <div className="my-5">
            <h1>Skills</h1>
            <div className="flex items-center gap-1">
              {user?.profile?.skills.length !== 0 ? (
                user?.profile?.skills.map((item, index) => <Badge key={index}>{item}</Badge>)
              ) : (
                <span>NA</span>
              )}
            </div>
          </div>
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label className="text-md font-bold">Resume</Label>
            {isResume ? (
              <a
                href={user?.profile?.resume}
                target="_blank" rel="noopener noreferrer"
                className="text-blue-500 w-full hover:underline cursor-pointer"
              >
                {user?.profile?.resumeOriginalName}
              </a>
            ) : (
              <span>Null</span>
            )}
          </div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto text-bold bg-white rounded-2xl">
        <h1 className="text-xl font-bold my-5">Applied Jobs</h1>
        {/* Application Table */}
        <AppliedJobTable />
      </div>
    </div>
  );
};

export default Profile;
