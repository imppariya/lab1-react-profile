import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import ProfileCard from "./components/ProfileCard";

function App() {
  const [githubData, setGithubData] = useState(null);
  const username = "imppariya";
  const [skills, setSkills] = useState([
    { id: 1, name: "React" },
    { id: 2, name: "Git" },
  ]);
  const [newSkill, setNewSkill] = useState("");
  const [theme, setTheme] = useState("light");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => {
    const fetchGitHub = async () => {
      setLoading(true);
      setError(null);
      try {
        let response = await fetch(`https://api.github.com/users/${username}`);

        if (response.status === 404) {
          setError("User not found");
          return;
        } else if (!response.ok) {
          setError(`Error: ${response.message}`);
          return;
        }
        setLoading(false);
        response = await response.json();
        console.log(response);
        setGithubData(response);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchGitHub();
  }, []);
  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;

    setSkills((prev) => {
      const nextId = prev.length ? Math.max(...prev.map((s) => s.id)) + 1 : 1;
      return [...prev, { id: nextId, name: trimmed }];
    });

    setNewSkill("");
  };
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setTheme(savedTheme);
  }, []);
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };
  const filteredSkill =
    searchTerm.trim() === ""
      ? []
      : skills.filter((skill) =>
          skill.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
  const deleteSkill = (idToDelete) => {
    setSkills((prev) => prev.filter((skill) => skill.id !== idToDelete));
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        backgroundColor: theme === "dark" ? "#111" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
      }}
    >
      <button onClick={toggleTheme}>
        Change Theme {theme === "light" ? "Dark" : "Light"}
      </button>
      <h1>My Team Portfolio</h1>
      <input
        value={searchTerm}
        placeholder="Search Skill"
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {filteredSkill.map((skill) => (
        <li key={skill.id}>
          {skill.name.includes("React") ? (
            <span style={{ fontWeight: "bold" }}>{skill.name}</span>
          ) : (
            skill.name
          )}
          <button onClick={() => deleteSkill(skill.id)}>❌</button>
        </li>
      ))}
      <input
        value={newSkill}
        placeholder="Add a skill"
        onChange={(e) => setNewSkill(e.target.value)}
      />
      <button onClick={addSkill}>Add</button>
      <ul>
        {skills.map((skill) => (
          <li key={skill.id}>{skill.name}</li>
        ))}
      </ul>
      <ProfileCard
        name="Pariya Vimolchalao"
        role="Student @ CEDT"
        bio="JengzMak"
      />
      <ProfileCard
        name="John Doe"
        role="Guest Developer"
        bio="I love coding and learning new things."
      />
      {loading && <p>⏳ Loading...</p>}

      {!loading && error && <p style={{ color: "red" }}>❌ {error}</p>}

      {!loading && !error && githubData && (
        <ProfileCard
          name={githubData.name || githubData.login}
          role="Github User"
          bio={githubData.bio || "No bio available"}
        />
      )}
    </div>
  );
}

export default App;
