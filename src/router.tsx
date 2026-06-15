import { Routes, Route } from "react-router";
import { BrowserRouter } from "react-router-dom";
import { Home } from "./pages/home/home";


export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}