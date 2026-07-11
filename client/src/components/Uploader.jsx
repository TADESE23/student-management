import React, { useState } from "react";

export default function Uploader({ onSubmit }) {
  const [file_path, setFilePath] = useState("");
  return (
    <div className="flex gap-2">
      <input
        className="border p-2 rounded w-full"
        placeholder="Enter file path (or URL)"
        value={file_path}
        onChange={(e) => setFilePath(e.target.value)}
      />
      <button
        className="bg-green-600 text-white px-4 py-2 rounded"
        onClick={() => onSubmit(file_path)}
      >
        Submit
      </button>
    </div>
  );
}
