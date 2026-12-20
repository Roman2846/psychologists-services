import { useEffect, useState } from "react";
import PsychologistCard from "../components/PsychologistCard/PsychologistCard";
import Loader from "../components/Loader/Loader";
import { getPsychologists } from "../services/psychologists";
import { useAuthStore } from "../store/authStore";
import { useFavoritesStore } from "../store/favoritesStore";
import type { Psychologist } from "../types/psychologist";
import { Link } from "react-router-dom";
import favoritesCss from "./Favorites.module.css";
import css from "./Psychologists.module.css";

export default function Favorites() {
  const [psychologists, setPsychologists] = useState<Psychologist[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(3);

  const user = useAuthStore((state) => state.user);
  const favorites = useFavoritesStore((state) => state.favorites);

  const favoriteIds = user ? (favorites[user.uid] ?? []) : [];

  const favoritePsychologists = psychologists.filter((psychologist) =>
    favoriteIds.includes(psychologist.id),
  );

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
        {isLoading && <Loader />}

        {error && <p>{error}</p>}

        {!isLoading && !error && favoritePsychologists.length === 0 && (
          <div className={favoritesCss.empty}>
            <h2 className={favoritesCss.title}>Your favorites list is empty</h2>

            <p className={favoritesCss.text}>
              Add psychologists to your favorites to easily find them later.
            </p>

            <Link to="/psychologists" className={favoritesCss.link}>
              Explore psychologists
            </Link>
          </div>
        )}

        {!isLoading && !error && favoritePsychologists.length > 0 && (
          <div className={css.list}>
            {favoritePsychologists
              .slice(0, visibleCount)
              .map((psychologist) => (
                <PsychologistCard
                  key={psychologist.id}
                  psychologist={psychologist}
                />
              ))}
          </div>
        )}

        {visibleCount < favoritePsychologists.length && (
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
