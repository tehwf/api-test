import { useState, useEffect, useCallback } from "react";

const DEFAULT_ENDPOINT = "/processed-user";

export default function ProcessedUsers() {
    const [endpoint, setEndpoint] = useState(DEFAULT_ENDPOINT);
    const [users, setUsers] = useState([]);
    const [columns, setColumns] = useState([]);
    const [status, setStatus] = useState("idle");
    const [errorMsg, setErrorMsg] = useState("");

    const loadUsers = useCallback(async () => {
        setStatus("loading");
        setErrorMsg("");
        try {
            const res = await fetch(endpoint);
            if(!res.ok) throw new Error (`HTTP{ ${res.status}`);
            const data = await res.json();

            if(!Array.isArray(data) || data.length === 0) {
                setUsers([]);
                setColumns([]);
                setStatus("success");
                return;
            }

            setColumns(Object.keys(data[0]));
            setUsers(data);
            setStatus("success");
        } catch (err) {
            setErrorMsg(err.message || "Error occured.");
            setStatus("error");
        }
    }, [endpoint]);

    useEffect(() => {
        loadUsers();
    }, []);

    return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-xl font-semibold text-slate-800 mb-4">
          Processed Users
        </h1>
 
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            className="flex-1 border border-slate-300 rounded px-3 py-1.5 text-sm font-mono"
          />
          <button
            onClick={loadUsers}
            className="bg-slate-800 text-white text-sm px-4 py-1.5 rounded hover:bg-slate-700 transition-colors"
          >
            Reload
          </button>
        </div>
 
        {status === "loading" && (
          <p className="text-slate-500 text-sm">Loading...</p>
        )}
 
        {status === "error" && (
          <p className="text-red-600 text-sm">
            Error loading data: {errorMsg}
          </p>
        )}
 
        {status === "success" && users.length === 0 && (
          <p className="text-slate-500 text-sm">No data returned.</p>
        )}
 
        {status === "success" && users.length > 0 && (
          <>
            <p className="text-slate-500 text-sm mb-2">
              Loaded {users.length} users.
            </p>
            <div className="overflow-x-auto rounded border border-slate-200 bg-white shadow-sm">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    {columns.map((col) => (
                      <th
                        key={col}
                        className="text-left px-3 py-2 whitespace-nowrap font-medium"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map((user, idx) => (
                    <tr
                      key={user.id ?? idx}
                      className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}
                    >
                      {columns.map((col) => (
                        <td
                          key={col}
                          className="px-3 py-2 border-t border-slate-100 max-w-xs truncate"
                          title={String(user[col] ?? "")}
                        >
                          {String(user[col] ?? "")}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}