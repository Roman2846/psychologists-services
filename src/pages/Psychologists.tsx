import { useEffect, useState } from "react";
import Filters from "../components/Filters/Filters";
import PsychologistCard from "../components/PsychologistCard/PsychologistCard";
import { getPsychologists } from "../services/psychologists";
import type { Psychologist } from "../types/psychologist";
import css from "./Psychologists.module.css";

export default function Psychologists() {
  const [psychologists, setPsychologists] = useState<Psychologist[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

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

  return (
    <section className={css.section}>
      <div className={css.container}>
        <Filters />

        {isLoading && <p>Loading...</p>}

        {error && <p>{error}</p>}

        <div className={css.list}>
          {psychologists.map((psychologist) => (
            <PsychologistCard
              key={psychologist.id}
              psychologist={psychologist}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
