import "../ide.css";

import { useState } from "react";

import axios from "axios";

import {
  toast,
} from "react-toastify";

import {
  Circles,
} from "react-loader-spinner";

import Editor from "../components/Editor/Editor";

import AI from "../components/AI/AI";

import History from "../components/History/History";

import Converter from "../components/Converter/Converter";

import Chat from "../components/Chat/Chat";

import {
  languages,
  starterCode,
} from "../utils/languages";

import API from "../services/compilerApi";

import {
  getAISuggestion,
} from "../services/aiApi";

export default function IDE() {

  const [languageId,
    setLanguageId] =
    useState(71);

  const [code,
    setCode] = useState(
      starterCode[71]
    );

  const [output,
    setOutput] =
    useState("");

  const [loading,
    setLoading] =
    useState(false);

  const [aiSuggestion,
    setAiSuggestion] =
    useState("");

  const [darkMode,
    setDarkMode] =
    useState(true);

  const selectedLanguage =
    languages.find(
      (lang) =>
        lang.id === languageId
    );

  // RUN CODE

  const runCode = async () => {

    setLoading(true);

    try {

      const { data } =
        await API.post(
          "/submissions",
          {
            source_code: code,
            language_id: languageId,
            stdin: "",
          }
        );

      const token = data.token;

      let result = null;

      while (
        !result ||
        result.status.id <= 2
      ) {

        const response =
          await API.get(
            `/submissions/${token}?base64_encoded=false`
          );

        result = response.data;

        if (
          result.status.id <= 2
        ) {

          await new Promise(
            (resolve) =>
              setTimeout(
                resolve,
                1000
              )
          );

        }
      }

      if (result.stdout) {

        setOutput(
          result.stdout
        );

        setLoading(false);

        toast.success(
          "Code executed successfully 🚀"
        );

      } else if (
        result.stderr
      ) {

        setOutput(
          result.stderr
        );

        setLoading(false);

        toast.error(
          "Compilation error"
        );

      } else {

        setOutput(
          "Error running code"
        );

        setLoading(false);

      }

    } catch (error) {

      console.log(error);

      setOutput(
        "Compilation failed"
      );

      setLoading(false);

      toast.error(
        "Execution failed"
      );

    }
  };

  // AI ANALYSIS

  const handleAISuggestion =
    async () => {

      setAiSuggestion(
        "Generating AI analysis..."
      );

      const suggestion =
        await getAISuggestion(
          code,
          selectedLanguage.name
        );

      setAiSuggestion(
        suggestion
      );

      toast.success(
        "AI analysis completed 🤖"
      );
    };

  // SAVE CODE

  const handleSaveCode =
    async () => {

      try {

        const user =
          JSON.parse(
            localStorage.getItem(
              "user"
            )
          );

        const response =
          await axios.post(
            "http://localhost:5000/api/code/save",
            {
              userId: user.id,
              language:
                selectedLanguage.name,
              code,
            }
          );

        toast.success(
          response.data.message
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to save code"
        );

      }
    };

  return (

    <div
      className="ide-container"
      style={{
        background:
          darkMode
            ? "#0f172a"
            : "#f8fafc",

        color:
          darkMode
            ? "white"
            : "black",
      }}
    >

      {/* NAVBAR */}

      <div className="navbar">

        <div className="logo">
          AI Cloud IDE
        </div>

        <div className="controls">

          <select
            value={languageId}
            onChange={(e) => {

              const id =
                Number(
                  e.target.value
                );

              setLanguageId(id);

              setCode(
                starterCode[id]
              );

            }}
          >

            {languages.map(
              (lang) => (

                <option
                  key={lang.id}
                  value={lang.id}
                >
                  {lang.name}
                </option>

              )
            )}

          </select>

          <button
            className="run-btn"
            onClick={runCode}
          >
            ▶ Run Code
          </button>

          <button
            className="ai-btn"
            onClick={
              handleAISuggestion
            }
          >
            🤖 AI Suggestion
          </button>

          <button
            className="ai-btn"
            onClick={
              handleSaveCode
            }
          >
            💾 Save Code
          </button>

          <button
            className="ai-btn"
            onClick={() =>
              setDarkMode(
                !darkMode
              )
            }
          >
            {darkMode
              ? "☀ Light"
              : "🌙 Dark"}
          </button>

        </div>

      </div>

      {/* MAIN SECTION */}

      <div className="main-section">

        <History
          setCode={setCode}
          setLanguageId={
            setLanguageId
          }
        />

        <div className="editor-section">

          <Editor
            code={code}
            setCode={setCode}
            language={
              selectedLanguage.monaco
            }
            darkMode={darkMode}
          />

          <Converter
            code={code}
            sourceLanguage={
              selectedLanguage.name
            }
          />

          <Chat />

        </div>

        <div className="ai-section">

          <AI
            aiSuggestion={
              aiSuggestion
            }
          />

        </div>

      </div>

      {/* OUTPUT */}

      <div className="output-section">

        <div className="output-title">
          Output
        </div>

        <div className="output-text">

          {loading ? (

            <div
              style={{
                display: "flex",
                justifyContent:
                  "center",
                alignItems:
                  "center",
                height: "100%",
              }}
            >

              <Circles
                height="80"
                width="80"
                color="#22d3ee"
                ariaLabel="loading"
              />

            </div>

          ) : (

            output

          )}

        </div>

      </div>

    </div>
  );
}