import { useEffect, useState } from "react";
import JobCard from "../components/JobCard";

function Jobs() {

    const [jobs, setJobs] = useState([]);

    async function deleteJob(id) {

      await fetch(`http://localhost:5000/jobs/${id}`, {
          method: "DELETE"
      });

      fetchJobs();

    }

    async function fetchJobs() {

        const response = await fetch("http://localhost:5000/jobs");

        const data = await response.json();

        setJobs(data);

    }

    useEffect(() => {
        fetchJobs();
    }, []);

    return (

        <div className="min-h-screen bg-gray-100">

            <div className="max-w-6xl mx-auto py-10">

                <h1 className="text-4xl font-bold mb-8">
                    All Jobs
                </h1>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {jobs.map((job) => (
                        <JobCard
                            key={job.id}
                            job={job}
                            deleteJob={deleteJob}
                        />
                    ))}

                </div>

            </div>

        </div>

    );

}

export default Jobs;