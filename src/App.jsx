import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import teams from "./teams.json";

function Heading() {
  return (
    <div>
      <h1>NCAA Basketball Teams</h1>
      <p>A March Madness team directory.</p>
    </div>
  );
}

function TeamCard({ team }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
      <h2>{team.school}</h2>
      <p>Mascot: {team.name}</p>
      <p>
        Location: {team.city}, {team.state}
      </p>
    </div>
  );
}

function TeamList() {
  return (
    <div>
      {teams.teams.map((team) => (
        <TeamCard key={team.tid} team={team} />
      ))}
    </div>
  );
}

function App() {
  return (
    <>
      <Heading />
      <TeamList />
    </>
  );
}

export default App
