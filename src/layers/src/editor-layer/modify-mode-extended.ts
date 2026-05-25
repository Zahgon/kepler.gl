// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {
  ModifyMode,
  Feature,
  LineString,
  Point,
  Viewport as NebulaViewport
} from '@deck.gl-community/editable-layers';
import {Viewport} from '@deck.gl/core';

import {EDITOR_LAYER_PICKING_RADIUS} from '@kepler.gl/constants';

const RIGHT_BUTTON = 2;

/**
 * Show helper only when the point is close enough to the line.
 */
export class ModifyModeExtended extends ModifyMode {
  // @ts-expect-error expect to return no point when object is too far
  getNearestPoint(
    line: Feature<LineString>,
    inPoint: Feature<Point>,
    viewport: Viewport | null | undefined
  ) {
      throw new Error("STUB");
  }

  handleClick(event, props) {
      throw new Error("STUB");
  }
}
