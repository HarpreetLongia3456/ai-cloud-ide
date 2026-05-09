import Editor from "@monaco-editor/react";

export default function CodeEditor({

  code,

  setCode,

  language,

  darkMode,

}) {

  return (

    <Editor
      height="500px"
      language={language}
      value={code}
      theme={
        darkMode
          ? "vs-dark"
          : "light"
      }
      onChange={(value) =>
        setCode(value)
      }
    />

  );
}