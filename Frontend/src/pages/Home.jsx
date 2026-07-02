import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import JobCard from "../components/JobCard";
import { useState, useEffect } from "react";

function Home() {
    const [jobs, setJobs] = useState([]);

    async function fetchJobs(){

    const response = await fetch(
        "http://localhost:5000/jobs"
    );

    const data = await response.json();

    setJobs(data);

    }

    useEffect(() => {
    fetchJobs();
    }, []);


    return (

        <div className="bg-gray-100 min-h-screen">

            <Hero/>

            <SearchBar/>

            <div className="max-w-6xl mx-auto mt-10">

                <h2 className="text-3xl font-bold mb-6">
                    Featured Jobs
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {jobs.map(job=>(
                        <JobCard key={job.id} job={job}/>
                    ))}

                </div>

            </div>

        </div>

    )

}

export default Home;