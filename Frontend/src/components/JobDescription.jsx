import React, { useEffect, useState } from "react";
import Navbar from "./shared/Navbar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Bookmark, Share2, MapPin, Briefcase } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { setSingleJob } from "@/redux/jobSlice";
import axios from "axios";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "@/utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

const JobDescription = () => {
  const { singleJob } = useSelector((store) => store.job);
  const { user } = useSelector((store) => store.auth);
  const isInitiallyApplied = singleJob?.applications?.some((application) => application.applicant === user?._id) || false;
  const [isApplied, setIsApplied] = useState(isInitiallyApplied)
// console.log("Checking Initial State", isApplied)
  const params = useParams();
  const jobId = params.id;
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const applyJobHandler = async () => {
    try {
      const res = await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`,{ withCredentials: true });
      if (res.data.success) {
        setIsApplied(true) // update the local state
        const updateSingleJob = {...singleJob, applications:[...singleJob.applications,{applicant:user?._id}]}
        dispatch(setSingleJob(updateSingleJob)) // helps us to real timeUI update
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message);
    }
  };

  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {withCredentials: true,});
        // console.log(res)
        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));
          setIsApplied(res.data.job.applications.some(application => application.applicant === user?._id))
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchSingleJob();
  }, [jobId, dispatch, user?._id]);


  const shareOnWhatsApp = () => {
  const text = `Check out this job:\n${singleJob?.title}\nLocation: ${singleJob?.location}\nSalary: ${singleJob?.salary} LPA\nApply here: ${window.location.href}`;
  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
};

const shareOnGmail = () => {
  const subject = `Job Opportunity: ${singleJob?.title}`;
  const body = `Hi,\n\nCheck out this job I found:\n\nTitle: ${singleJob?.title}\nLocation: ${singleJob?.location}\nSalary: ${singleJob?.salary} LPA\n\nApply here: ${window.location.href}\n\nRegards`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=&su=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
  window.open(gmailUrl, "_blank");
};

const applyHandler = ()=>{
  if(!user){
    navigate("/login")
  }
}

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto my-10 px-4">
        {/* HEADER */}
        <div className="bg-white p-6 rounded-xl shadow-md border mb-8">
          <div className="flex items-center justify-between">
            {/* Job Title */}
            <div>
              <h1 className="text-2xl font-bold">{singleJob?.title}</h1>

              <div className="flex items-center gap-2 mt-3">
                <Badge className="text-red-700 font-semibold bg-white shadow border">
                  {singleJob?.position} Positions
                </Badge>
                <Badge className="text-blue-700 font-semibold bg-white shadow border">
                  {singleJob?.jobType}
                </Badge>
                <Badge className="text-purple-700 font-semibold bg-white shadow border">
                  {singleJob?.salary} LPA
                </Badge>
              </div>

              <div className="flex items-center gap-4 mt-3 text-gray-600">
                <span className="flex items-center gap-1">
                  <MapPin size={18} /> {singleJob?.location}
                </span>
                <span className="flex items-center gap-1">
                  <Briefcase size={18} /> {singleJob?.experienceLevel} Years
                  Experience
                </span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3">
              <Button
                onClick={isApplied ? null : applyJobHandler}
                disabled={isApplied}
                className={`px-6 py-2 rounded-md font-semibold ${
                  isApplied
                    ? "bg-gray-500 cursor-not-allowed" // APPLIED: gray color
                    : "bg-amber-500 hover:bg-amber-600" // NOT APPLIED: yellow color
                }`}
              >
                {isApplied ? "Already Applied" : "Apply Now"}
              </Button>

              <Button variant="outline" className="flex items-center gap-2">
                <Bookmark size={18} />
              </Button>

              <div className="flex items-center gap-2">
              <Button variant="outline" onClick={shareOnWhatsApp}>
              <Share2 size={18} className="text-green-600" /> WhatsApp
              </Button>

              <Button variant="outline" onClick={shareOnGmail}>
              <Share2 size={18} className="text-red-600" /> Gmail
             </Button>
             </div>

            </div>
          </div>
        </div>

        {/* JOB DETAILS */}
        <div className="bg-white p-6 rounded-xl shadow border">
          <h2 className="text-xl font-bold border-b pb-3 mb-4">Job Details</h2>

          <div className="space-y-2 text-gray-800">
            <p>
              <span className="font-semibold">Role:</span> {singleJob?.title}
            </p>
            <p>
              <span className="font-semibold">Location:</span>{" "}
              {singleJob?.location}
            </p>
            <p>
              <span className="font-semibold">Experience:</span>{" "}
              {singleJob?.experienceLevel} Years
            </p>
            <p>
              <span className="font-semibold">Salary:</span> {singleJob?.salary}{" "}
              LPA
            </p>
            <p>
              <span className="font-semibold">Total Applicants:</span>{" "}
              {singleJob?.applications?.length}
            </p>
            <p>
              <span className="font-semibold">Posted On:</span>{" "}
              {/* {singleJob?.company?.createdAt.split("T")[0]} */}
            </p>
          </div>

          {/* DESCRIPTION */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Job Description</h3>
            <p className="text-gray-700 leading-relaxed">
              {singleJob?.description}
            </p>
          </div>

          {/* Skills */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3">Skills Required</h3>
            <div className="flex gap-3 flex-wrap">
              {singleJob?.requirements?.map((skills, i) => (
                <Badge key={i} className="bg-gray-100 text-gray-700 border">
                  {skills}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default JobDescription;
