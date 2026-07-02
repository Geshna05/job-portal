import { useNavigate } from "react-router-dom";


function JobCard({ job, deleteJob }) {
    const navigate = useNavigate();

    return (

        <div className="bg-white rounded-xl shadow-md p-5">

            <h2 className="text-2xl font-bold">
                {job.title}
            </h2>

            <p className="text-gray-600 mt-2">
                🏢 {job.company}
            </p>

            <p className="mt-2">
                📍 {job.location}
            </p>

            <div className="flex gap-3 mt-5">

                <button  onClick={() => navigate(`/edit-job/${job.id}`)}
                    className="bg-blue-950 text-white px-4 py-2 rounded-lg"
                >
                    ✏ Edit
                </button>

                <button
                    onClick={() => deleteJob(job.id)}
                    className="bg-red-950 text-white px-4 py-2 rounded-lg"
                >
                    🗑 Delete
                </button>

            </div>

        </div>

    );

}

export default JobCard;