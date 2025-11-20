import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Verb from "./components/Verb";
import "./App.css";
import Layout from "./components/Layout";
import VerbDetail from "./components/VerbDetail";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/home"/>}></Route>
            <Route path="/home" element={<Home />}></Route>
            <Route path="/verb" element={<Verb />}></Route>
            <Route path="/verb/:verbBase" element={<VerbDetail />}></Route>
            <Route path="about" element={<About />}></Route>
            <Route path="contact" element={<Contact />}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
