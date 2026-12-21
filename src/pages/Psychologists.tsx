import { useEffect, useState } from "react";
import Filters, { type FilterOption } from "../components/Filters/Filters";
import PsychologistCard from "../components/PsychologistCard/PsychologistCard";
import {
  getPsychologistsPage,
  type PsychologistsCursor,
} from "../services/psychologists";
import type { Psychologist } from "../types/psychologist";
import Loader from "../components/Loader/Loader";
import css from "./Psychologists.module.css";

export default function Psychologists() {
  const [psychologists, setPsychologists] = useState<Psychologist[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [cursor, setCursor] = useState<PsychologistsCursor | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>("A to Z");

  useEffect(() => {
    let cancelled = false;

    const fetchPsychologists = async () => {
      setIsLoading(true);
      setError("");
      setPsychologists([]);
      setCursor(null);
      setHasMore(false);
      setIsLoadingMore(false);

      try {
        const data = await getPsychologistsPage(selectedFilter);

        if (cancelled) return;

        setPsychologists(data.psychologists);
        setCursor(data.cursor);
        setHasMore(data.hasMore);
      } catch (error) {
        if (cancelled) return;

        console.error(error);
        setError("Failed to load psychologists.");
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchPsychologists();

    return () => {
      cancelled = true;
    };
  }, [selectedFilter]);

  const handleLoadMore = async () => {
    if (!cursor || !hasMore || isLoadingMore || isLoading) return;

    setIsLoadingMore(true);
    setError("");

    try {
      const data = await getPsychologistsPage(selectedFilter, cursor);

      setPsychologists((prev) => [...prev, ...data.psychologists]);
      setCursor(data.cursor);
      setHasMore(data.hasMore);
    } catch (error) {
      console.error(error);
      setError("Failed to load more psychologists.");
    } finally {
      setIsLoadingMore(false);
    }
  };

  return (
    <section className={css.section}>
      <div className={css.container}>
        <Filters
          selected={selectedFilter}
          onChange={(option) => {
            if (!isLoadingMore) {
              setSelectedFilter(option);
            }
          }}
        />

        {isLoading && <Loader />}

        {error && <p>{error}</p>}

        <div className={css.list}>
          {psychologists.map((psychologist) => (
            <PsychologistCard
              key={psychologist.id}
              psychologist={psychologist}
            />
          ))}
        </div>

        {hasMore && !isLoading && (
          <button
            type="button"
            className={css.loadMore}
            onClick={handleLoadMore}
            disabled={isLoadingMore}
          >
            {isLoadingMore ? "Loading..." : "Load more"}
          </button>
        )}
      </div>
    </section>
  );
}
