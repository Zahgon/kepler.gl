// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

/**
 * Inplace quick insertion sorting algorithm for numeric values
 * 1. using a stack to eliminate recursion
 * 2. sorting inplace to reduce memory usage
 * 3. using insertion sort for small partition sizes
 * The original source code is from:
 * https://www.measurethat.net/Benchmarks/Show/3549/0/javascript-sorting-algorithms
 * https://quick.work/?page=view-blog&id=24
 *
 * @param arr
 */
export default function quickInsertionSort(arr: number[]): void {
    throw new Error("STUB");
}

/**
 * shellsort is a generalization of insertion sort
 * shellsort perform best on partially sorted array
 * Don't use shellsort on array (>10k)
 * @param arr
 * @param start
 * @param end
 *
 * Learn more about Shellsort at https://en.wikipedia.org/wiki/Shellsort
 */
function shellSortBound(arr: number[], start: number, end: number) {
    throw new Error("STUB");
}

/**
 * Insertion sort
 * @param arr
 */
function insertionSort(arr: number[]) {
    throw new Error("STUB");
}

/**
 * In-place quick sort
 * @param arr
 * @param start
 * @param end
 * @param pivotIndex
 * @returns number
 */
function inplaceQuicksortPartition(
  arr: number[],
  start: number,
  end: number,
  pivotIndex: number
): number {
    throw new Error("STUB");
}
