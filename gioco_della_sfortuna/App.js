import React, { useState } from "react";

import Home from "./Schermate/Home";
import Game from "./Schermate/Home";
import End from "./Schermate/Home";

export default function App() {
  const [schermata, setSchermata] = useState("home");

  if (schermata === "home") {
    return (
      <Home
        vaiGameScreen={() => setSchermata("game")}
      />
    );
  }

  if (schermata === "game") {
    return (
      <Game
        vaiEndScreen={() => setSchermata("end")}
      />
    );
  }

  return (
    <End
      restartGame={() => setSchermata("home")}
    />
  );
}