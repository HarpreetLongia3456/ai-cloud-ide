import { useEffect, useState } from "react";

import axios from "axios";

import "./History.css";

export default function History({

  setCode,

  setLanguageId,

}) {

  const [savedCodes,
    setSavedCodes] =
    useState([]);

  useEffect(() => {

    fetchCodes();

  }, []);

  const fetchCodes =
    async () => {

      try {

        const user =
          JSON.parse(
            localStorage.getItem(
              "user"
            )
          );

        const response =
          await axios.get(
            `http://localhost:5000/api/code/${user.id}`
          );

        setSavedCodes(
          response.data
        );

      } catch (error) {

        console.log(error);

      }
    };

  return (

    <div className="history-container">

      <h2 className="history-title">
        📜 Saved Codes
      </h2>

      {savedCodes.map((item) => (

        <div
          key={item._id}
          className="history-card"
          onClick={() => {

            setCode(item.code);

          }}
        >

          <h3>
            {item.language}
          </h3>

          <p>
            {item.code.substring(
              0,
              80
            )}
            ...
          </p>

        </div>

      ))}

    </div>
  );
}