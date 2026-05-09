export default function Output({ output }) {
  return (
    <div className="bg-black text-green-400 p-4 h-[20vh] overflow-y-auto">
      <h2 className="text-xl mb-2">Output</h2>
      <pre>{output}</pre>
    </div>
  );
}