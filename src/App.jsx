import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Story from "./pages/Story";
import Memories from "./pages/Memories";
import Letter from "./pages/Letter";
import Surprise from "./pages/Surprise";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/story" element={<Story />} />
      <Route path="/memories" element={<Memories />} />
      <Route path="/letter" element={<Letter />} />
      <Route path="/surprise" element={<Surprise />} />
    </Routes>
  );
}

export default App;