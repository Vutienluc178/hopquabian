/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export const randomColor = () => {
  const colors = ['text-red-500', 'text-blue-500', 'text-green-500', 'text-yellow-400', 'text-purple-500', 'text-pink-500', 'text-cyan-400', 'text-orange-500'];
  return colors[Math.floor(Math.random() * colors.length)];
};

export const getWeightedRandom = <T extends { weight: number }>(items: T[]): T => {
  const totalWeight = items.reduce((sum, item) => sum + (Number(item.weight) || 1), 0);
  let random = Math.random() * totalWeight;
  for (const item of items) {
    random -= (Number(item.weight) || 1);
    if (random <= 0) return item;
  }
  return items[items.length - 1];
};

export const parseCSV = (str: string): string[][] => {
  const arr: string[][] = [];
  let quote = false;
  let row = 0, col = 0;
  arr[row] = [];
  arr[row][col] = '';
  for (let c = 0; c < str.length; c++) {
    const cc = str[c], nc = str[c + 1];
    if (cc === '"' && quote && nc === '"') { arr[row][col] += cc; ++c; continue; }
    if (cc === '"') { quote = !quote; continue; }
    if (cc === ',' && !quote) { ++col; arr[row][col] = ''; continue; }
    if (cc === '\r' && nc === '\n' && !quote) { ++row; col = 0; arr[row] = []; arr[row][col] = ''; ++c; continue; }
    if (cc === '\n' && !quote) { ++row; col = 0; arr[row] = []; arr[row][col] = ''; continue; }
    if (cc === '\r' && !quote) { ++row; col = 0; arr[row] = []; arr[row][col] = ''; continue; }
    arr[row][col] += cc;
  }
  return arr;
};

export function shuffleArray<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}
