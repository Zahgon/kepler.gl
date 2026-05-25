// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {Bounds} from '@kepler.gl/types';
import {Layer} from '@kepler.gl/layers';
import {
  MAX_LATITUDE,
  MIN_LATITUDE,
  MAX_LONGITUDE,
  MIN_LONGITUDE,
  validateLongitude,
  validateLatitude
} from '@kepler.gl/utils';

/**
 * takes a list of layer bounds and returns a single bound
 */
export function processLayerBounds(layerBounds: Bounds[]): Bounds {
  return layerBounds.reduce(
    (res, b) => {
          throw new Error("STUB");
      },
    [MAX_LONGITUDE, MAX_LATITUDE, MIN_LONGITUDE, MIN_LATITUDE]
  );
}

/**
 * return center of map from given points
 * @param layers
 * @returns coordinates of map center, empty if not found
 */
export function findMapBounds(layers: Layer[]): Bounds | null {
  // find bounds in formatted layerData
  // take ALL layers into account when finding map bounds
  const availableLayerBounds = layers.reduce((res, l) => {
      throw new Error("STUB");
  }, [] as Bounds[]);
  // return null if no layer is available
  if (availableLayerBounds.length === 0) {
    return null;
  }
  // merge bounds in each layer
  return processLayerBounds(availableLayerBounds);
}
