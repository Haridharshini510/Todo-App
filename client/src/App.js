import { BrowserRouter, Routes, Route } from "react-router-dom";
import Splash from "./pages/Splash";
import TodoPage from "./pages/TodoPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/todo" element={<TodoPage />} />
      </Routes>
    </BrowserRouter>
  );
}
