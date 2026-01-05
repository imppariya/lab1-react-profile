import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import ProfileCard from "./components/ProfileCard";

function App() {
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
    </div>
  );
}

export default App;
