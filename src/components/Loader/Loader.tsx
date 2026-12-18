import css from "./Loader.module.css";

export default function Loader() {
  return (
    <div className={css.wrapper} role="status">
      <span className={css.spinner} aria-hidden="true" />
      <p className={css.text}>Loading...</p>
    </div>
  );
}
