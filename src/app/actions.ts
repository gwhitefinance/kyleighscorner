"use server";

import { reasonsToLove } from "@/lib/notes";

function getRandomItem<T>(arr: T[]): T {
  const randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex];
}

export async function getRandomReason(): Promise<string> {
  return getRandomItem(reasonsToLove) || "I love everything about you.";
}
