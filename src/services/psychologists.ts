import { ref, get } from "firebase/database";
import { db } from "../firebase/config";
import type { Psychologist } from "../types/psychologist";

export const getPsychologists = async (): Promise<Psychologist[]> => {
  const snapshot = await get(ref(db, "/"));

  if (!snapshot.exists()) {
    return [];
  }

  const psychologists: Psychologist[] = [];

  snapshot.forEach((child) => {
    psychologists.push({
      ...child.val(),
      id: child.key,
    });
  });

  return psychologists;
};
