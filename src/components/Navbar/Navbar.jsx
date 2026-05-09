export default function Navbar({
  languageId,
  setLanguageId,
  languages,
  runCode,
  getSuggestion,
}) {
  return (
    <div className="bg-gray-950 text-white p-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold">
        AI Cloud IDE
      </h1>

      <div className="flex items-center gap-4">
        <select
          value={languageId}
          onChange={(e) =>
            setLanguageId(Number(e.target.value))
          }
          className="bg-slate-800 p-2 rounded"
        >
          {languages.map((lang) => (
            <option key={lang.id} value={lang.id}>
              {lang.name}
            </option>
          ))}
        </select>

        <button
          onClick={runCode}
          className="bg-green-600 px-4 py-2 rounded hover:bg-green-700"
        >
          ▶ Run Code
        </button>

        <button
          onClick={getSuggestion}
          className="bg-cyan-600 px-4 py-2 rounded hover:bg-cyan-700"
        >
          🤖 AI Suggestion
        </button>
      </div>
    </div>
  );
}