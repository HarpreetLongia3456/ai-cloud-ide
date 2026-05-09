import { useState } from "react";

import axios from "axios";

import "../ide.css";

export default function Register() {

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [message, setMessage] =
    useState("");

  const handleRegister = async (
    e
  ) => {

    e.preventDefault();

    try {

      const response =
        await axios.post(
          "http://localhost:5000/api/auth/register",
          {
            name,
            email,
            password,
          }
        );

      setMessage(
        response.data.message
      );

    } catch (error) {

      setMessage(
        error.response?.data
          ?.message ||
          "Registration Failed"
      );

    }
  };

  return (

    <div
      style={{
        height: "100vh",
        background:
          "#0f172a",
        display: "flex",
        justifyContent:
          "center",
        alignItems:
          "center",
      }}
    >

      <form
        onSubmit={handleRegister}
        style={{
          background:
            "#111827",
          padding: "40px",
          borderRadius: "14px",
          width: "400px",
          display: "flex",
          flexDirection:
            "column",
          gap: "18px",
        }}
      >

        <h1
          style={{
            color: "#22d3ee",
            textAlign: "center",
          }}
        >
          Register
        </h1>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          style={inputStyle}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          style={inputStyle}
        />

        <button
          type="submit"
          style={buttonStyle}
        >
          Register
        </button>

        <p
          style={{
            color: "white",
            textAlign: "center",
          }}
        >
          {message}
        </p>

      </form>

    </div>
  );
}

const inputStyle = {

  padding: "12px",

  borderRadius: "8px",

  border: "none",

  background: "#1e293b",

  color: "white",

  fontSize: "15px",

};

const buttonStyle = {

  padding: "12px",

  border: "none",

  borderRadius: "8px",

  background: "#0891b2",

  color: "white",

  fontSize: "16px",

  cursor: "pointer",

  fontWeight: "bold",

};