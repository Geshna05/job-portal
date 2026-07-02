import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddJob() {

    const [title, setTitle] = useState("");
    const [company, setCompany] = useState("");
    const [location, setLocation] = useState("");

    const navigate = useNavigate();

    async function handleAddJob() {

        if (!title || !company || !location) {
            alert("Please fill all fields.");
            return;
        }

        const response = await fetch("http://localhost:5000/jobs", {

            method: "POST",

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

            alert("Job Added Successfully!");

            navigate("/jobs");

        }

    }

    return (

        <div className="min-h-screen bg-gray-100 flex justify-center items-center">

            <div className="bg-white shadow-lg rounded-xl p-8 w-96">

                <h1 className="text-3xl font-bold mb-6 text-center">
                    Add Job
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
                        onClick={handleAddJob}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                    >
                        Add Job
                    </button>

                </div>

            </div>

        </div>

    );

}

export default AddJob;