import { useEffect, useState } from "react";
import Filters from "../components/Filters/Filters";
import PsychologistCard from "../components/PsychologistCard/PsychologistCard";
import { getPsychologists } from "../services/psychologists";
import type { Psychologist } from "../types/psychologist";
import Loader from "../components/Loader/Loader";
import css from "./Psychologists.module.css";

export default function Psychologists() {
  const [psychologists, setPsychologists] = useState<Psychologist[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const fetchPsychologists = async () => {
      try {
        const data = await getPsychologists();
        setPsychologists(data);
      } catch (error) {
        console.error(error);
        setError("Failed to load psychologists.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPsychologists();
  }, []);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  return (
    <section className={css.section}>
      <div className={css.container}>
        <Filters />

        {isLoading && <Loader />}

        {error && <p>{error}</p>}

        <div className={css.list}>
          {psychologists.slice(0, visibleCount).map((psychologist) => (
            <PsychologistCard
              key={psychologist.id}
              psychologist={psychologist}
            />
          ))}
        </div>

        {visibleCount < psychologists.length && (
          <button
            type="button"
            className={css.loadMore}
            onClick={handleLoadMore}
          >
            Load more
          </button>
        )}
      </div>
    </section>
  );
}
