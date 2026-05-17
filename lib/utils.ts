import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCounter(value: number, suffix = "") {
  return `${value.toLocaleString("en-IN")}${suffix}`;
}
