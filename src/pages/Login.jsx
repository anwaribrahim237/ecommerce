import React, { useState } from "react";
import { loginUser } from "../api/authApi";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  console.log(formData, "formdata");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // const handleLogin = async (e) => {
  //   e.preventDefault();

  //   try {
  //     const response = await loginUser(formData);
  //     console.log(response);
  //     console.log(response.data);
  //     localStorage.setItem("token", response.data.token);

  //     localStorage.setItem(
  //       "user",
  //       JSON.stringify({
  //         username: response.data.username,
  //         role: response.data.role,
  //       }),
  //     );

  //     // alert("Login Successful");

  //     // navigate("/");
  //   } catch (error) {
  //     alert("Invalid Username or Password");
  //   }
  // };
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser(formData);
      console.log(response, "response");
      const token = response.data;

      localStorage.setItem("token", token);

      // Decode JWT
      const decoded = jwtDecode(token);

      console.log(decoded, "decoded");

      localStorage.setItem(
        "user",
        JSON.stringify({
          username: decoded.sub,
          role: decoded.role,
          userId: decoded.userId,
        }),
      );

      navigate("/");
    } catch (error) {
      console.error(error);
      console.error(error.response);
      alert(error.message);
    }
  };
  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleLogin} autoComplete="off">
        <input
          type="text"
          name="username"
          value={formData.username}
          placeholder="Username"
          onChange={handleChange}
          autoComplete="off"
        />

        <br />
        <br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          value={formData.password}
          autoComplete="off"
        />

        <br />
        <br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
