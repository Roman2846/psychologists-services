import {
  ref,
  get,
  query,
  orderByChild,
  orderByKey,
  limitToFirst,
  limitToLast,
  startAfter,
  endBefore,
} from "firebase/database";

import type { QueryConstraint } from "firebase/database";
import type { FilterOption } from "../components/Filters/Filters";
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

const PAGE_SIZE = 3;

export interface PsychologistsCursor {
  key: string;
  value: string | number;
}

interface PsychologistsPage {
  psychologists: Psychologist[];
  cursor: PsychologistsCursor | null;
  hasMore: boolean;
}

export const getPsychologistsPage = async (
  filter: FilterOption,
  cursor: PsychologistsCursor | null = null,
): Promise<PsychologistsPage> => {
  let orderField: "name" | "price_per_hour" | "rating" | null = null;
  let descending = false;

  switch (filter) {
    case "A to Z":
      orderField = "name";
      break;

    case "Z to A":
      orderField = "name";
      descending = true;
      break;

    case "Less than 10$":
      orderField = "price_per_hour";
      break;

    case "Greater than 10$":
      orderField = "price_per_hour";
      descending = true;
      break;

    case "Popular":
      orderField = "rating";
      descending = true;
      break;

    case "Not popular":
      orderField = "rating";
      break;

    case "Show all":
      break;
  }

  const constraints: QueryConstraint[] = [
    orderField ? orderByChild(orderField) : orderByKey(),
  ];

  if (cursor) {
    if (orderField) {
      constraints.push(
        descending
          ? endBefore(cursor.value, cursor.key)
          : startAfter(cursor.value, cursor.key),
      );
    } else {
      constraints.push(startAfter(cursor.key));
    }
  }

  constraints.push(
    descending ? limitToLast(PAGE_SIZE + 1) : limitToFirst(PAGE_SIZE + 1),
  );

  const snapshot = await get(query(ref(db, "/"), ...constraints));

  const psychologists: Psychologist[] = [];

  snapshot.forEach((child) => {
    psychologists.push({
      ...child.val(),
      id: child.key,
    });
  });

  if (descending) {
    psychologists.reverse();
  }

  const hasMore = psychologists.length > PAGE_SIZE;
  const page = psychologists.slice(0, PAGE_SIZE);
  const last = page[page.length - 1];

  return {
    psychologists: page,
    hasMore,
    cursor: last
      ? {
          key: last.id,
          value: orderField ? last[orderField] : last.id,
        }
      : null,
  };
};
