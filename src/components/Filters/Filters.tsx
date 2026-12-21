import { useEffect, useRef, useState } from "react";

import css from "./Filters.module.css";

const options = [
  "A to Z",
  "Z to A",
  "Less than 10$",
  "Greater than 10$",
  "Popular",
  "Not popular",
  "Show all",
] as const;

export type FilterOption = (typeof options)[number];

interface FiltersProps {
  selected: FilterOption;
  onChange: (option: FilterOption) => void;
}

export default function Filters({ selected, onChange }: FiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  const filtersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        filtersRef.current &&
        !filtersRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (option: FilterOption) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className={css.filters} ref={filtersRef}>
      <p className={css.label}>Filters</p>

      <button
        type="button"
        className={css.button}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={`Filters: ${selected}`}
      >
        {selected}

        <svg
          className={`${css.arrow} ${isOpen ? css.arrowOpen : ""}`}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="m6 9 6 6 6-6"
            stroke="#FBFBFB"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <ul className={css.dropdown}>
          {options.map((option) => (
            <li key={option}>
              <button
                type="button"
                className={`${css.option} ${selected === option ? css.active : ""}`}
                onClick={() => handleSelect(option)}
                aria-pressed={selected === option}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
