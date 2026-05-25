// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import AggregationLayer, {AggregationLayerConfig} from '../aggregation-layer';
import {ScatterplotLayer} from '@deck.gl/layers';

import {DeckGLClusterLayer} from '@kepler.gl/deckgl-layers';
import ClusterLayerIcon from './cluster-layer-icon';
import {
  ColorRange,
  Merge,
  VisConfigColorRange,
  VisConfigNumber,
  VisConfigRange,
  VisConfigSelection
} from '@kepler.gl/types';
import {CHANNEL_SCALES, AggregationTypes} from '@kepler.gl/constants';
import {VisualChannels} from '../base-layer';

export type ClusterLayerVisConfigSettings = {
  opacity: VisConfigNumber;
  clusterRadius: VisConfigNumber;
  colorRange: VisConfigColorRange;
  radiusRange: VisConfigRange;
  colorAggregation: VisConfigSelection;
};

export type ClusterLayerVisConfig = {
  opacity: number;
  clusterRadius: number;
  colorRange: ColorRange;
  radiusRange: [number, number];
  colorAggregation: AggregationTypes;
};

export type ClusterLayerConfig = Merge<AggregationLayerConfig, {visConfig: ClusterLayerVisConfig}>;

export const clusterVisConfigs: {
  opacity: 'opacity';
  clusterRadius: 'clusterRadius';
  colorRange: 'colorRange';
  radiusRange: 'clusterRadiusRange';
  colorAggregation: 'colorAggregation';
} = {
  opacity: 'opacity',
  clusterRadius: 'clusterRadius',
  colorRange: 'colorRange',
  radiusRange: 'clusterRadiusRange',
  colorAggregation: 'colorAggregation'
};

export default class ClusterLayer extends AggregationLayer {
  declare visConfigSettings: ClusterLayerVisConfigSettings;
  declare config: ClusterLayerConfig;

  constructor(props) {
      throw new Error("STUB");
  }

  get type(): 'cluster' {
      throw new Error("STUB");
  }

  get layerIcon() {
      throw new Error("STUB");
  }

  get visualChannels(): VisualChannels {
      throw new Error("STUB");
  }

  renderLayer(opts) {
      throw new Error("STUB");
  }
}
