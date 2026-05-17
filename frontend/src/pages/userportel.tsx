import { useState } from "react";

const UserPortal = () => {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");

  const sendActivity = async (action: string, severity: string) => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/user-activity", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          action,
          severity,
        }),
      });

      const data = await res.json();
      setMessage(data.status);
    } catch (err) {
      console.error(err);
      setMessage("Error sending activity");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white space-y-6">
      <h1 className="text-2xl font-bold">User Interaction Portal</h1>

      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="p-2 text-black rounded"
      />

      <div className="flex flex-col gap-3">
        <button
          onClick={() => sendActivity("Successful login", "LOW")}
          className="bg-green-500 px-4 py-2 rounded"
        >
          Login Successfully
        </button>

        <button
          onClick={() => sendActivity("Failed login attempt", "HIGH")}
          className="bg-red-500 px-4 py-2 rounded"
        >
          Failed Login
        </button>

        <button
          onClick={() => sendActivity("Accessed restricted page", "HIGH")}
          className="bg-yellow-500 px-4 py-2 rounded"
        >
          Access Restricted Page
        </button>

        <button
          onClick={() => sendActivity("File upload", "MEDIUM")}
          className="bg-blue-500 px-4 py-2 rounded"
        >
          Upload File
        </button>
      </div>

      {message && <p className="text-sm">{message}</p>}
    </div>
  );
};

export default UserPortal;