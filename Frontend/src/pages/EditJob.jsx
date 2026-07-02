import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useEffect } from "react";

function EditJob() {

    const [title, setTitle] = useState("");
    const [company, setCompany] = useState("");
    const [location, setLocation] = useState("");

    const navigate = useNavigate();
    const { id } = useParams();

    async function fetchJob(){

        const response = await fetch(
            `http://localhost:5000/jobs/${id}`
        );

        const data = await response.json();

        setTitle(data.title);
        setCompany(data.company);
        setLocation(data.location);

    }

    useEffect(() => {

        fetchJob();

    }, [id]);

    async function handleEditJob() {

        if (!title || !company || !location) {
            alert("Please fill all fields.");
            return;
        }

        const response = await fetch(`http://localhost:5000/jobs/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title,
                company,
                location
            })

        });

        const data = await response.json();

        if (data.success) {

            alert("Job Edited Successfully!");

            navigate("/jobs");

        }

    }

    return (

        <div className="min-h-screen bg-gray-100 flex justify-center items-center">

            <div className="bg-white shadow-lg rounded-xl p-8 w-96">

                <h1 className="text-3xl font-bold mb-6 text-center">
                    Edit Job
                </h1>

                <div className="space-y-4">

                    <input
                        type="text"
                        placeholder="Job Title"
                        value={title}
                        onChange={(e)=>setTitle(e.target.value)}
                        className="w-full border rounded-lg px-4 py-3"
                    />

                    <input
                        type="text"
                        placeholder="Company"
                        value={company}
                        onChange={(e)=>setCompany(e.target.value)}
                        className="w-full border rounded-lg px-4 py-3"
                    />

                    <input
                        type="text"
                        placeholder="Location"
                        value={location}
                        onChange={(e)=>setLocation(e.target.value)}
                        className="w-full border rounded-lg px-4 py-3"
                    />

                    <button
                        onClick={handleEditJob}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                    >
                        Edit Job
                    </button>

                </div>

            </div>

        </div>

    );

}

export default EditJob;