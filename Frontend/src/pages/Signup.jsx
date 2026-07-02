import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    async function handleSignup() {

        if (!name || !email || !password) {
            alert("Please fill all fields.");
            return;
        }

        const response = await fetch("http://localhost:5000/signup", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                password
            })

        });

        const data = await response.json();

        if (data.success) {

            alert(data.message);

            navigate("/login", {
              state: {
                  email
              }
            });

        } else {

            alert(data.message);

        }

    }

    return (

        <div className="min-h-screen bg-gray-100 flex justify-center items-center">

            <div className="bg-white shadow-lg rounded-xl w-96 p-8">

                <h1 className="text-3xl font-bold text-center mb-6">
                    Signup
                </h1>

                <div className="space-y-4">

                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full border rounded-lg px-4 py-3 outline-none"
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border rounded-lg px-4 py-3 outline-none"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border rounded-lg px-4 py-3 outline-none"
                    />

                    <button
                        onClick={handleSignup}
                        className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
                    >
                        Signup
                    </button>

                </div>

            </div>

        </div>

    );

}

export default Signup;