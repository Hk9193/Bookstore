import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import AuthLayout from "../components/AuthLayout";
import { loginUser } from "../api/authApi";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    email: "",

    password: "",

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await loginUser(formData);

      // Save JWT Token
        localStorage.setItem(
          "token",
          response.data.access_token
        );

        // Save Logged In User
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        // Redirect based on role
        if (response.data.user.role === "seller") {

          navigate("/seller");

        }

        else {

          navigate("/");

        }
    }

    catch (error) {

      alert(error.response?.data?.detail || "Login Failed");

    }

  };

  return (

    <AuthLayout title="Login">

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div>

          <label className="font-medium">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            className="w-full mt-2 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        <div>

          <label className="font-medium">
            Password
          </label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            className="w-full mt-2 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        <div className="text-right">

          <button
            type="button"
            className="text-blue-600"
          >
            Forgot Password?
          </button>

        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
        >
          Login
        </button>

        <p className="text-center">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="text-blue-600 font-semibold"
          >
            Register
          </Link>

        </p>

      </form>

    </AuthLayout>

  );

}

export default Login;