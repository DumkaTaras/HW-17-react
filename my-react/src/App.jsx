import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";


import Add_Contact from "./addContacts/add_Contact";
import "./App.css";

function App() {


  return (
    <div className="container">

      <h2>Phonebook</h2>
      <Add_Contact/>
    </div>
  );
}

export default App;
