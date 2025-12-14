import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router";

const LatestJobCards = ({ job }) => {
  const navigate = useNavigate()
  return (
    <div onClick={()=>navigate(`/description/${job._id}`)} className="p-5 rounded-md shadow-xl bg-white border border-[#cf9903] cursor-pointer">
      <div>
        <h1 className="font-bold text-lg">{job?.company?.name}</h1>
        <p className="text-sm text-gray-500">India</p>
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
    </div>
  );
};

export default LatestJobCards;
