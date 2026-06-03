import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import { Link } from "react-router-dom";

function Register () {

    const [userCredentials,setUserCredentials] = useState({
        username : "",
        password : "",
        email : "",
        phoneNumber : "",
        confirmPassword : ""
    });

    function handleChange(event) {
        const {name,value} = event.target;
        setUserCredentials(prev => ({
            ...prev,
            [name]: value
       }));
    }

    function handleSubmit(event) {
        event.preventDefault();
        
        if(userCredentials.password !== userCredentials.confirmPassword){
            alert("Passwords Do Not Match");
            return;
        }

        if(userCredentials.phoneNumber && userCredentials.phoneNumber.length !== 10){
            alert("Invalid Phone Number Entered!");
            return;
        }

        console.log(userCredentials);
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        
        <form 
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-md w-80 space-y-4"
        >
          <h2 className="text-2xl font-semibold text-center">
            Register
          </h2>

          <Input label="Email" type="email" name="email"
            placeholder="Enter Your Email"
            value={userCredentials.email}
            onChange={handleChange}
            required
          />

          <Input label="Phone (Optional)" type="tel" name="phoneNumber"
            placeholder="Enter Phone Number"
            value={userCredentials.phoneNumber}
            onChange={handleChange}
          />

          <Input label="Username" type="text" name="username"
            placeholder="Enter Username"
            value={userCredentials.username}
            onChange={handleChange}
            required
          />

          <Input label="Password" type="password" name="password"
            placeholder="Enter Password"
            value={userCredentials.password}
            onChange={handleChange}
            required
          />

          <Input label="Confirm Password" type="password" name="confirmPassword"
            placeholder="Re-enter Password"
            value={userCredentials.confirmPassword}
            onChange={handleChange}
            required
          />

          <Button type="submit">Register</Button>

          <p className="text-sm text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-500 hover:underline">
              Login
            </Link>
          </p>

        </form>
      </div>
    );
}

export default Register;