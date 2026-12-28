import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/ThemeContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import FullPortfolio from "./pages/FullPortfolio";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

export default function App() {
  return <ThemeProvider><Routes><Route element={<Layout/>}>
    <Route path="/" element={<FullPortfolio/>}/>
    <Route path="/home" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/experience" element={<Experience/>}/>
    <Route path="/projects" element={<Projects/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="*" element={<FullPortfolio/>}/>
  </Route></Routes></ThemeProvider>;
}
