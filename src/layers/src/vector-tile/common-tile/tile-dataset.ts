// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {Field as KeplerField} from '@kepler.gl/types';
import {quickInsertionSort} from '@kepler.gl/utils';

import IterableTileSet, {RowCountAccessor} from './iterable-tile-set';
import {pruneQuantiles} from './tile-utils';

export type Datum = number | string | null;

type RowValueAccessor<T> = (
  field: KeplerField,
  row: T extends Iterable<infer V> ? V : never
) => Datum;
type RowValueAccessorFactory<T> = (
  field?: KeplerField,
  indexKey?: number | null
) => RowValueAccessor<T>;

type TileAccessors<T, I extends Iterable<any> = T extends Iterable<any> ? T : never> = {
  getTileId: (tile: T) => string;
  getIterable: (tile: T) => I;
  getRowCount: RowCountAccessor<I>;
  getRowValue: RowValueAccessorFactory<I>;
};

/**
 * Per-tile stats, for caching
 */
type TileFieldStats = {
  extent?: [number, number];
  sample?: Datum[];
  uniqueValues?: Set<Datum>;
};

/**
 * Stateful class offering dataset-style functions for the set of tiles.
 */
export default class TileDataset<T, I extends Iterable<any> = T extends Iterable<any> ? T : never> {
  private accessors: TileAccessors<T, I>;
  private tiles: readonly T[];
  private tileSet: IterableTileSet<I>;
  private tileIds: Set<string> = new Set();

  /** Cache for per-tile field stats: tileId -> fieldId -> stats */
  private tileStats: Map<string, Map<string, TileFieldStats>> = new Map();

  constructor(accessors: TileAccessors<T, I>, tiles?: readonly T[]) {
      throw new Error("STUB");
  }

  /**
   * Invalidate the cached data
   */
  invalidateCache(): void {
    // TODO: implement later
  }

  /**
   * Update the set of tiles in the viewport
   */
  updateTiles(tiles: readonly T[]): void {
      throw new Error("STUB");
  }

  /**
   * Return current tiles
   */
  getTiles(): readonly T[] {
      throw new Error("STUB");
  }

  /**
   * Get the min/max domain of a field
   */
  getExtent(field: KeplerField): [number, number] {
      throw new Error("STUB");
  }

  /**
   * Get a sample of field values to use in estimating quantiles
   */
  getQuantileSample(field: KeplerField, minRowCount = 1000): number[] {
      throw new Error("STUB");
  }

  /**
   * Get a set of unique values for a field
   */
  getUniqueValues(field: KeplerField): Datum[] {
      throw new Error("STUB");
  }

  private getTileStat<K extends keyof TileFieldStats>(
    tile: T,
    field: KeplerField,
    stat: K
  ): TileFieldStats[K] {
      throw new Error("STUB");
  }

  private setTileStat<K extends keyof TileFieldStats>(
    tile: T,
    field: KeplerField,
    stat: K,
    value: TileFieldStats[K]
  ): void {
      throw new Error("STUB");
  }
}

/**
 * Get the min/max domain of a field in a given tile
 */
function getTileExtent<I extends Iterable<any>>(
  iterable: I,
  field: KeplerField,
  accessor: RowValueAccessor<I>
): [number, number] | undefined {
    throw new Error("STUB");
}

/**
 * Get unique values for a field in a given tile
 */
function getTileUniqueValues<I extends Iterable<any>>(
  iterable: I,
  field: KeplerField,
  accessor: RowValueAccessor<I>,
  maxUniques = 20
): Set<Datum> {
    throw new Error("STUB");
}

function areEqualSets(a: Set<string>, b: Set<string>): boolean {
    throw new Error("STUB");
}
