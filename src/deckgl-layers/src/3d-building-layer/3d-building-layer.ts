// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {CompositeLayer} from '@deck.gl/core';
import {TileLayer as DeckGLTileLayer} from '@deck.gl/geo-layers';
import {SolidPolygonLayer, SolidPolygonLayerProps} from '@deck.gl/layers';
import {BLEND_PARAMS_ALPHA} from '@kepler.gl/constants';

import {getTileData} from './3d-building-utils';
import {ThreeDBuildingLayerProps, TileDataItem, TileLoadProps} from './types';

export default class ThreeDBuildingLayer extends CompositeLayer<ThreeDBuildingLayerProps> {
  // this layer add its subLayers to the redux store, and push sample data

  renderSubLayers(props: SolidPolygonLayerProps<any>) {
      throw new Error("STUB");
  }

  renderLayers() {
      throw new Error("STUB");
  }
}
