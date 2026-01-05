import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import ProfileCard from "./components/ProfileCard";

function App() {
  const [githubData, setGithubData] = useState(null);
  const username = "imppariya";

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}`)
      .then((res) => res.json())
      .then((data) => {
        setGithubData(data);
      })
      .catch((err) => console.log(err));
  }, []);
  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <h1>My Team Portfolio</h1>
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
      {githubData ? (
        <ProfileCard
          name={githubData.name || githubData.login}
          role="Github User"
          bio={githubData.bio || "No bio available"}
        />
      ) : (
        <p>Loading data from github</p>
      )}
    </div>
  );
}

export default App;
