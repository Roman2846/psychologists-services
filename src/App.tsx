import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import { Toaster } from "react-hot-toast";

import Header from "./components/Header/Header";
import Home from "./pages/Home";
import PrivateRoute from "./components/PrivateRoute/PrivateRoute";
import Loader from "./components/Loader/Loader";

const Psychologists = lazy(() => import("./pages/Psychologists"));
const Favorites = lazy(() => import("./pages/Favorites"));

export default function App() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  useAuth();

  return (
    <div className={isHome ? "home-layout" : "app-layout"}>
      <Header />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#fbfbfb",
            color: "#191a15",
            borderRadius: "12px",
            padding: "16px",
            fontSize: "14px",
            fontWeight: 500,
            maxWidth: "360px",
          },
          success: {
            iconTheme: {
              primary: "#54be96",
              secondary: "#fbfbfb",
            },
          },
          error: {
            iconTheme: {
              primary: "#e74a3b",
              secondary: "#fbfbfb",
            },
          },
        }}
      />

      <main>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/psychologists" element={<Psychologists />} />
            <Route
              path="/favorites"
              element={
                <PrivateRoute>
                  <Favorites />
                </PrivateRoute>
              }
            />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}
