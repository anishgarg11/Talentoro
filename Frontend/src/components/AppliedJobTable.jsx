import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'
import { useSelector } from 'react-redux'

const AppliedJobTable = () => {
    const {allAppliedJobs} = useSelector(store=> store.job)

    // text capitalize 
    function capitalize(text) {
  return text && text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

  return (
    <div>
    <Table>
<TableCaption>A List of Your Applied Jobs</TableCaption>
    <TableHeader>
        <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Job Roles</TableHead>
            <TableHead>Company</TableHead>
            <TableHead className="text-right">Status</TableHead>
        </TableRow>
    </TableHeader>
    <TableBody>
        {
            allAppliedJobs.length<=0 ? (<sapn>You haven't applied any job yet</sapn>) :(allAppliedJobs.map((appliedJob)=>(
                <TableRow key={appliedJob._id}>
                   <TableCell>
                    {new Date(appliedJob?.createdAt)
                    .getDate()
                    .toString()
                    .padStart(2, "0") +
                    "-" +
                    (new Date(appliedJob?.createdAt).getMonth() + 1)
                      .toString()
                      .padStart(2, "0") +
                    "-" +
                    new Date(appliedJob?.createdAt).getFullYear()}
                   </TableCell>
                   <TableCell>{appliedJob?.job?.title}</TableCell>
                   <TableCell>{appliedJob?.job?.company?.name}</TableCell>
                   <TableCell className="text-right">
                    <Badge className={appliedJob?.status === "accepted" ? "bg-green-500" :appliedJob.status === "rejected" ? "bg-red-500" : "bg-yellow-500"}>
                    {capitalize(appliedJob?.status)}
                    </Badge >
                    </TableCell>
                </TableRow>
            ))
        )}
    </TableBody>
    </Table>
    </div>
  )
}

export default AppliedJobTable


