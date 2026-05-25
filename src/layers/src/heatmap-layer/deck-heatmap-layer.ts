// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {HeatmapLayer as DeckGLHeatmapLayer} from '@deck.gl/aggregation-layers';
import {editShader, insertBefore} from '@kepler.gl/deckgl-layers';

/**
 * Custom deck.gl HeatmapLayer subclass that patches GPU shaders
 * to match the visual appearance of the previous Mapbox GL heatmap layer.
 *
 * These patches ensure that existing saved maps render identically after
 * the migration from Mapbox heatmap to deck.gl heatmap.
 *
 * Two shader patches are applied:
 *
 * 1. Weights fragment shader (kernel):
 *    - Divides Gaussian kernel output by 8.5 and clips small values
 *      to remove visible hard edges at the radius boundary.
 *    - Changes the distance input from `2. * dist` to `dist` to
 *      correctly map the kernel falloff to the configured radius.
 *
 * 2. Max-weights fragment shader:
 *    - Forces the red channel to 1.0, because Mapbox assumes
 *      a max weight of 1.0 when sampling the color ramp.
 */
export default class KeplerHeatmapLayer extends DeckGLHeatmapLayer {
  getShaders(shaders: any) {
      throw new Error("STUB");
  }
}

KeplerHeatmapLayer.layerName = 'HeatmapLayer';
