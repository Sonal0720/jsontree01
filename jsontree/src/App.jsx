import { useState } from "react";
import ReactFlow, { Background, Controls } from "reactflow";
import "reactflow/dist/style.css";

function App() {
  const sampleJSON = {
    users: [
      {
        name: "Alice",
        age: 25,
        city: "Wonderland",
        hobbies: ["reading", "music"],
      },
      {
        name: "Bob",
        age: 30,
        city: "Mumbai",
        hobbies: ["gaming", "travel"],
      },
      {
        name: "Charlie",
        age: 28,
        city: "Delhi",
        hobbies: ["coding", "cricket"],
      },
    ],
    company: {
      name: "TechSoft",
      active: true,
    },
  };

  const [jsonText, setJsonText] = useState(JSON.stringify(sampleJSON, null, 2));
  const [error, setError] = useState("");
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Create tree from JSON
  const createTree = () => {
    setError("");
    try {
      const data = JSON.parse(jsonText);
      let nodeId = 1;
      const newNodes = [];
      const newEdges = [];

      const buildTree = (obj, parentId, path, depth = 0, y = 0) => {
        const thisId = nodeId++;
        const type = Array.isArray(obj)
          ? "array"
          : typeof obj === "object" && obj !== null
          ? "object"
          : "primitive";

        newNodes.push({
          id: String(thisId),
          position: { x: depth * 200 + window.innerWidth / 6, y: y * 70 + 50 },
          data: {
            label:
              type === "primitive"
                ? `${path.split(".").pop()}: ${String(obj)}`
                : path.split(".").pop() || "root",
          },
          style: {
            background:
              type === "object"
                ? "#93c5fd"
                : type === "array"
                ? "#86efac"
                : "#fdba74",
            border: "1px solid #000",
            padding: 5,
            borderRadius: 8,
          },
        });

        if (parentId) {
          newEdges.push({
            id: `${parentId}-${thisId}`,
            source: String(parentId),
            target: String(thisId),
          });
        }

        if (typeof obj === "object" && obj !== null) {
          const keys = Object.keys(obj);
          keys.forEach((key, i) => {
            buildTree(obj[key], thisId, `${path}.${key}`, depth + 1, y * 2 + i);
          });
        }
      };

      buildTree(data, null, "$");
      setNodes(newNodes);
      setEdges(newEdges);
    } catch {
      setError(" Invalid JSON! Please check your input.");
      setNodes([]);
      setEdges([]);
    }
  };

  // Highlight search result
  const handleSearch = () => {
    const found = nodes.find((n) => n.data.label.toLowerCase().includes(search.toLowerCase()));
    if (found) {
      alert(`Match found: ${found.data.label}`);
      setNodes((prev) =>
        prev.map((n) =>
          n.id === found.id
            ? { ...n, style: { ...n.style, border: "3px solid red" } }
            : { ...n, style: { ...n.style, border: "1px solid #000" } }
        )
      );
    } else {
      alert(" No match found");
    }
  };

  // Reset sample
  const resetSample = () => {
    setJsonText(JSON.stringify(sampleJSON, null, 2));
    setNodes([]);
    setEdges([]);
    setError("");
  };

  // Clear input
  const clearAll = () => {
    setJsonText("");
    setNodes([]);
    setEdges([]);
    setError("");
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        background: darkMode ? "#1f2937" : "#f9fafb",
        color: darkMode ? "#f3f4f6" : "#111",
      }}
    >
      {/* Left Panel */}
      <div
        style={{
          width: "30%",
          padding: "10px",
          borderRight: "1px solid #ccc",
        }}
      >
        <h2>JSON Tree Visualizer</h2>

        <textarea
          rows={14}
          value={jsonText}
          onChange={(e) => setJsonText(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            fontFamily: "monospace",
            borderRadius: "5px",
          }}
        />
        {error && <p style={{ color: "red" }}>{error}</p>}

        <button onClick={createTree} style={{ marginTop: "10px", padding: "5px 10px" }}>
          Visualize
        </button>
        <button onClick={resetSample} style={{ marginLeft: "5px", padding: "5px 10px" }}>
          Load Sample
        </button>
        <button onClick={clearAll} style={{ marginLeft: "5px", padding: "5px 10px" }}>
          Clear
        </button>
        <button onClick={() => setDarkMode(!darkMode)} style={{ marginLeft: "5px", padding: "5px 10px" }}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        <div style={{ marginTop: "20px" }}>
          <input
            placeholder="Search key or value"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: "70%", padding: "5px" }}
          />
          <button onClick={handleSearch} style={{ padding: "5px 10px" }}>
            Search
          </button>
        </div>
      </div>

      {/* Right Panel */}
      <div style={{ flexGrow: 1 }}>
        <ReactFlow nodes={nodes} 
        edges={edges} 
        fitView
        fitViewOptions={{ padding: 0.3 }}
        style={{ background: darkMode ? "#111827" : "#f3f4f6" }}

       >
          <Background />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}

export default App;
