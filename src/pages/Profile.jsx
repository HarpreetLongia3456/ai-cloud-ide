import { useEffect, useState } from "react";

import axios from "axios";

export default function Profile() {

  const [savedCount,
    setSavedCount] =
    useState(0);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {

    const fetchSavedCodes =
      async () => {

        try {

          const response =
            await axios.get(
              `http://localhost:5000/api/code/${user.id}`
            );

          setSavedCount(
            response.data.length
          );

        } catch (error) {

          console.log(error);

        }
      };

    fetchSavedCodes();

  }, [user.id]);

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "40px",
      }}
    >

      <div
        style={{
          maxWidth: "700px",
          margin: "auto",
          background: "#111827",
          padding: "40px",
          borderRadius: "16px",
        }}
      >

        <h1
          style={{
            color: "#22d3ee",
            marginBottom: "30px",
          }}
        >
          👤 User Profile
        </h1>

        <h2>
          Name:
          {" "}
          {user?.name}
        </h2>

        <h3>
          Email:
          {" "}
          {user?.email}
        </h3>

        <h3>
          Saved Codes:
          {" "}
          {savedCount}
        </h3>

        <h3>
          Platform:
          AI Cloud IDE
        </h3>

        <div
          style={{
            marginTop: "30px",
          }}
        >

          <button
            onClick={() => {

              localStorage.clear();

              window.location.href =
                "/login";

            }}
            style={{
              padding: "12px 20px",
              background: "#dc2626",
              border: "none",
              borderRadius: "8px",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}