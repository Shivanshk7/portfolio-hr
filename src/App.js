import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

function App() {
  return (
    <div
      style={{
        backgroundColor: "#f6f2ee",
        color: "#1f1b18",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <Navbar />
      <Hero />
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "20px" }}>
        <About />
        <Experience />
        <Contact />
      </div>
    </div>
  );
}

export default App;
