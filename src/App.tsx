import { Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { HomePage } from "@/pages/HomePage";
import { UnderConstruction } from "@/pages/UnderConstruction";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<UnderConstruction />} />
        <Route path="experience" element={<UnderConstruction />} />
        <Route path="projects" element={<UnderConstruction />} />
        <Route path="contact" element={<UnderConstruction />} />
      </Route>
    </Routes>
  );
}

export default App;
