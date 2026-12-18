import { Routes, Route, useLocation } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";

import Header from "./components/Header/Header";
import Home from "./pages/Home";
import Psychologists from "./pages/Psychologists";
import Favorites from "./pages/Favorites";

export default function App() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  useAuth();

  return (
    <div className={isHome ? "home-layout" : "app-layout"}>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/psychologists" element={<Psychologists />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  );
}
