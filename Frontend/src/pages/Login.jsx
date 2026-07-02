import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate , useLocation} from "react-router-dom";

function Login() {

  const location = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {

    if (location.state?.email) {
        setEmail(location.state.email);
    }

  }, [location]);
  

  async function handleLogin() {

    const response = await fetch("http://localhost:5000/login", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        email,
        password
      })

    });

    const data = await response.json();

    console.log(data);

    if (data.success) {

      alert(data.message);

      navigate("/");

    } else {

      alert(data.message);

    }

  }


  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white shadow-lg rounded-xl w-96 p-8">

        <h1 className="text-3xl font-bold text-center mb-6">
          Login
        </h1>

        <div className="space-y-4">

          <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 outline-none"
          />

          <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 outline-none"
          />

          <button onClick={handleLogin}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Login
          </button>

        </div>

        <p className="text-center mt-6">

          Don't have an account?{" "}

          <Link
            to="/signup"
            className="text-blue-600 font-semibold"
          >
            Signup
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;