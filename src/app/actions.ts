"use server";

import { reasonsToLove } from "@/lib/notes";

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export async function getRandomReason(): Promise<string> {
  return getRandomItem(reasonsToLove) || "I love everything about you.";
}
