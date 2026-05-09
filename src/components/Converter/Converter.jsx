import { useState } from "react";

import axios from "axios";

import "./Converter.css";

export default function Converter({

  code,

  sourceLanguage,

}) {

  const [targetLanguage,
    setTargetLanguage] =
    useState("JavaScript");

  const [convertedCode,
    setConvertedCode] =
    useState("");

  const handleConvert =
    async () => {

      try {

        const response =
          await axios.post(
            "http://localhost:5000/api/converter/convert",
            {
              sourceLanguage,
              targetLanguage,
              code,
            }
          );

        setConvertedCode(
          response.data
            .convertedCode
        );

      } catch (error) {

        console.log(error);

        alert(
          "Conversion Failed"
        );

      }
    };

  return (

    <div className="converter-container">

      <h2 className="converter-title">
        🔄 Code Converter
      </h2>

      <select
        value={targetLanguage}
        onChange={(e) =>
          setTargetLanguage(
            e.target.value
          )
        }
        className="converter-select"
      >

        <option>
          JavaScript
        </option>

        <option>
          Python
        </option>

        <option>
          Java
        </option>

        <option>
          C++
        </option>

      </select>

      <button
        onClick={handleConvert}
        className="converter-btn"
      >
        Convert Code
      </button>

      <pre className="converted-output">
        {convertedCode}
      </pre>

    </div>
  );
}