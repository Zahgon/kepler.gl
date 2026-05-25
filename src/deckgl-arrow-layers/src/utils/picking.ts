// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

// deck.gl-community
// SPDX-License-Identifier: MIT
// Copyright (c) vis.gl contributors

import * as arrow from 'apache-arrow';
import {GetPickingInfoParams} from '@deck.gl/core';
import {GeoArrowPickingInfo} from '../types';

export interface GeoArrowExtraPickingProps {
  recordBatchIdx: number;
  tableOffsets: Uint32Array;
  data: {
    invertedGeomOffsets?: Uint8Array | Uint16Array | Uint32Array;
  };
}

export function getPickingInfo(
  {
    info,
    sourceLayer
  }: GetPickingInfoParams & {
    sourceLayer: {props: GeoArrowExtraPickingProps};
  },
  table: arrow.Table
): GeoArrowPickingInfo {
    throw new Error("STUB");
}

// This is vendored from Arrow JS because it's a private API
export function computeChunkOffsets<T extends arrow.DataType>(
  chunks: ReadonlyArray<arrow.Data<T>>
) {
    throw new Error("STUB");
}
