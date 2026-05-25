// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {h3GetResolution, H3Index, h3IsValid, h3ToGeo, h3ToGeoBoundary} from 'h3-js';
import {ALL_FIELD_TYPES} from '@kepler.gl/constants';

export {h3GetResolution, h3IsValid};

export type Centroid = [number, number];

// get vertices should return [lon, lat]
export function getVertices({id}: {id: H3Index}) {
    throw new Error("STUB");
}

// get centroid should return [lon, lat]
export function getCentroid({id}: {id: H3Index}): Centroid {
  // always reverse it to [lng, lat]
  return h3ToGeo(id).reverse() as Centroid;
}

export function idToPolygonGeo(object?: {id: H3Index}, properties?: any) {
    throw new Error("STUB");
}

export const isHexField = (field, _fieldIdx, _dataContainer) => {
  return field.type === ALL_FIELD_TYPES.h3;
};

export const getHexFields = (fields, dataContainer) =>
  fields.filter((f, i) => { throw new Error("STUB"); });
