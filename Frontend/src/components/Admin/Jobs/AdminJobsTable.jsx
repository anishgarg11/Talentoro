import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";

import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { Edit2, Eye, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";

const AdminJobsTable = () => {
  const {allAdminJobs, searchJobByText} = useSelector(store => store.job);
  const [filterJobs, setFilterJobs] = useState(allAdminJobs);
  const navigate = useNavigate();
   


  useEffect(() => {

    const query = searchJobByText.toLowerCase();

    const filtered = allAdminJobs.filter((job) => {
      const name = job?.company?.name?.toLowerCase() || "";
      const title = job?.title?.toLowerCase() || "";
      const location = job?.location?.toLowerCase() || "";
      const date = job?.createdAt?.split("T")[0] || ""; // YYYY-MM-DD format

      // Allow search by name, title, location and date
      return (
        name.includes(query) ||location.includes(query) || title.includes(query) || date.includes(query)
      );
    });

    setFilterJobs(filtered);
  }, [allAdminJobs, searchJobByText]);


  return (
    <div>
      <Table>
        <TableCaption>
          A List of Your Recented Posted Jobs
        </TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>Company Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filterJobs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-4">
                No Jobs Found
              </TableCell>
            </TableRow>
          ) : (
            filterJobs.map((job) => (
              <TableRow key={job._id}>

                <TableCell className="font-medium">{job?.company?.name}</TableCell>


                <TableCell>{job?.title}</TableCell>
                <TableCell>{job?.location}</TableCell>

                <TableCell>
                  {job.createdAt ? job.createdAt.split("T")[0] : "N/A"}
                </TableCell>


                <TableCell className="text-right">
                  <Popover>
                    <PopoverTrigger>
                      <MoreHorizontal className="cursor-pointer" />
                    </PopoverTrigger>

                    <PopoverContent className="w-32">
                      <div
                        onClick={() =>
                          navigate(`/admin/jobs/${job._id}`)
                        }
                        className="flex items-center gap-3 cursor-pointer hover:text-blue-600"
                      >
                        <Edit2 className="w-4" />
                        <span>Edit</span>
                      </div>
                      <div onClick={()=> navigate(`/admin/jobs/${job._id}/applicants`)} className="flex items-center w-fit gap-2 cursor-pointer mt-2">
                        <Eye className="w-4"/>
                        <span>Applicants</span>
                      </div>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminJobsTable;
