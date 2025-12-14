import { Bookmark } from "lucide-react";
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarImage } from "./ui/avatar";
import { useNavigate } from "react-router";

const Job = ({ job }) => {
  const navigate = useNavigate();
  // const jobId = "ascfgvs";

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
  };
  return (
    <div className="p-5 rounded-md shadow-xl bg-white border border-[#cf9903]">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          {daysAgoFunction(job?.createdAt) === 0
            ? "Today"
            : `${daysAgoFunction(job?.createdAt)} days Ago`}
        </p>
        <Button variant="outline" className="rounded-full" size="icon">
          <Bookmark />
        </Button>
      </div>

      <div className="flex items-center gap-2 my-2">
        <Button>
          <Avatar>
            <AvatarImage src={job?.company?.logo} alt="Company Logo" />
          </Avatar>
        </Button>
        <div>
          <h1 className="font-medium text-lg">{job?.company?.name}</h1>
          <p className="text-sm text-gray-500">India</p>
        </div>
      </div>
      <div>
        <h1 className="font-bold text-lg my-2">{job?.title}</h1>
        <p className="text-sm text-gray-600">{job?.description}</p>
      </div>
      <div className="flex items-center gap-2 mt-3">
        <Badge
          className={
            "text-red-700 font-bold text-sm bg-white shadow-lg border-gray-200"
          }
        >
          {job?.position} Position
        </Badge>
        <Badge
          className={
            "text-blue-700 font-bold text-sm bg-white shadow-lg border-gray-200"
          }
        >
          {job?.jobType}
        </Badge>
        <Badge
          className={
            "text-purple-700 font-bold text-sm bg-white shadow-lg border-gray-200"
          }
        >
          {job?.salary} LPA
        </Badge>
      </div>
      <div className="flex item-center gap-4 mt-4">
        <Button
          onClick={() => navigate(`/description/${job?._id}`)}
          variant="outline"
        >
          Details
        </Button>
        <Button className="bg-[#cf9903]">Save For Later</Button>
      </div>
    </div>
  );
};

export default Job;
