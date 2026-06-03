import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import { Link, useNavigate } from "react-router-dom";

function Login () {

    const [loginData , setLoginData] = useState({
        identifier : "",
        password : ""
    });

    const navigate = useNavigate();

    function handleChange(event) {
        const { name, value } = event.target;

        setLoginData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        const identifier = loginData.identifier.trim();
        const password = loginData.password.trim();

        if (!identifier || !password) {
            alert("Please fill all fields");
            return;
        }

        const isEmail = identifier.includes("@") && identifier.includes(".");

        if (isEmail) {
            console.log("Logging in with email:", identifier);
        } else {
            console.log("Logging in with username:", identifier);
        }

        localStorage.setItem("token", "dummy-token");

        navigate("/", { replace: true });

        window.location.reload();
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <form 
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-xl shadow-md w-80 space-y-4"
            >

                <h2 className="text-2xl font-semibold text-center">
                    Login
                </h2>

                <Input 
                    label="Username or Email"
                    name="identifier"
                    type="text"
                    placeholder="Enter Username or Email"
                    value={loginData.identifier}
                    onChange={handleChange}
                    required
                />

                <Input 
                    label="Password"
                    name="password"
                    type="password"
                    placeholder="Enter Password"
                    value={loginData.password}
                    onChange={handleChange}
                    required
                />

                <Button type="submit">
                    Login
                </Button>

                <p className="text-sm text-center">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-blue-500 hover:underline">
                        Register
                    </Link>
                </p>

            </form>
        </div>
    );
}

export default Login;