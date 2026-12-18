import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { signOut } from "firebase/auth";

import userIcon from "../../assets/icons/user.svg";

import { auth } from "../../firebase/config";
import { useAuthStore } from "../../store/authStore";

import AuthModal from "../AuthModal/AuthModal";

import css from "./Header.module.css";

export default function Header() {
  const [authMode, setAuthMode] = useState<"login" | "register" | null>(null);

  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      <header className={css.header}>
        <div className={css.container}>
          <div className={css.menuLogo}>
            <Link to="/" className={css.logo}>
              <span>psychologists</span>
              <span className={css.dot}>.</span>
              services
            </Link>

            <nav className={css.nav}>
              <NavLink to="/" end>
                Home
              </NavLink>
              <NavLink to="/psychologists">Psychologists</NavLink>

              {isAuthenticated && <NavLink to="/favorites">Favorites</NavLink>}
            </nav>
          </div>

          <div className={css.auth}>
            {!isLoading &&
              (isAuthenticated ? (
                <>
                  <div className={css.user}>
                    <img src={userIcon} alt="" className={css.userIcon} />

                    <span className={css.userName}>
                      {user?.displayName || user?.email}
                    </span>
                  </div>

                  <button
                    type="button"
                    className={css.logoutBtn}
                    onClick={handleLogout}
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className={css.loginBtn}
                    onClick={() => setAuthMode("login")}
                  >
                    Log In
                  </button>

                  <button
                    type="button"
                    className={css.registerBtn}
                    onClick={() => setAuthMode("register")}
                  >
                    Registration
                  </button>
                </>
              ))}
          </div>
        </div>
      </header>

      {authMode && (
        <AuthModal mode={authMode} onClose={() => setAuthMode(null)} />
      )}
    </>
  );
}
