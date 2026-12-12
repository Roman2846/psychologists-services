import { Link, NavLink } from "react-router-dom";
import css from "./Header.module.css";

export default function Header() {
  return (
    <header className={css.header}>
      <div className={css.container}>
        <div className={css.menuLogo}>
          <Link to="/" className={css.logo}>
            <span>psychologists</span>
            <span className={css.dot}>.</span>
            services
          </Link>

          <nav className={css.nav}>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/psychologists">Psychologists</NavLink>
          </nav>
        </div>

        <div className={css.auth}>
          <button type="button" className={css.loginBtn}>
            Log In
          </button>

          <button type="button" className={css.registerBtn}>
            Registration
          </button>
        </div>
      </div>
    </header>
  );
}
