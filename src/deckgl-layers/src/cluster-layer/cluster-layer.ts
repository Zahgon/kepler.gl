// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {CompositeLayer, GetPickingInfoParams, PickingInfo} from '@deck.gl/core';
import {ScatterplotLayer} from '@deck.gl/layers';

import geoViewport from '@mapbox/geo-viewport';
import CPUAggregator, {
  AggregationType,
  defaultColorDimension,
  DimensionType,
  getDimensionScale
} from '../layer-utils/cpu-aggregator';
import {getDistanceScales} from 'viewport-mercator-project';
import {max} from 'd3-array';

import {SCALE_TYPES, DEFAULT_COLOR_RANGE, LAYER_VIS_CONFIGS} from '@kepler.gl/constants';
import ClusterBuilder, {getGeoJSON} from '../layer-utils/cluster-utils';
import {RGBAColor} from '@kepler.gl/types';

const defaultRadius = LAYER_VIS_CONFIGS.clusterRadius.defaultValue;
const defaultRadiusRange = LAYER_VIS_CONFIGS.clusterRadiusRange.defaultValue;

const defaultGetColorValue = (points: Record<string, unknown>[]) => { throw new Error("STUB"); };
const defaultGetRadiusValue = (cell: {filteredPoints?: unknown[]; points: unknown[]}) =>
  { throw new Error("STUB"); };

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function processGeoJSON(this: CPUAggregator, step, props, aggregation, {viewport}) {
    throw new Error("STUB");
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function getClusters(this: CPUAggregator, step, props, aggregation, {viewport}) {
    throw new Error("STUB");
}

function getSubLayerRadius(
  dimensionState: {scaleFunc: (v: number) => number},
  dimension: DimensionType,
  layerProps: Record<string, any>
) {
    throw new Error("STUB");
}

export const clusterAggregation: AggregationType = {
  key: 'position',
  updateSteps: [
    {
      key: 'geojson',
      triggers: {
        position: {
          prop: 'getPosition',
          updateTrigger: 'getPosition'
        },
        filterData: {
          prop: 'filterData',
          updateTrigger: 'filterData'
        }
      },
      updater: processGeoJSON
    },
    {
      key: 'clustering',
      triggers: {
        clusterRadius: {
          prop: 'clusterRadius'
        },
        zoom: {
          prop: 'zoom'
        },
        width: {
          prop: 'width'
        },
        height: {
          prop: 'height'
        }
      },
      updater: getClusters
    }
  ]
};

function getRadiusValueDomain(this: CPUAggregator, step, props, dimensionUpdater) {
    throw new Error("STUB");
}

const clusterLayerDimensions: [DimensionType<RGBAColor>, DimensionType<number>] = [
  defaultColorDimension,
  {
    key: 'radius',
    accessor: 'getRadius',
    nullValue: 0,
    updateSteps: [
      {
        key: 'getDomain',
        triggers: {
          value: {
            prop: 'getRadiusValue',
            updateTrigger: 'getRadiusValue'
          }
        },
        updater: getRadiusValueDomain
      },
      {
        key: 'getScaleFunc',
        triggers: {
          domain: {prop: 'radiusDomain'},
          range: {prop: 'radiusRange'},
          scaleType: {prop: 'radiusScaleType'}
        },
        updater: getDimensionScale
      }
    ],
    getSubLayerAccessor: getSubLayerRadius,
    getPickingInfo: (dimensionState, cell, layerProps) => {
        throw new Error("STUB");
    }
  }
];

const defaultProps = {
  clusterRadius: defaultRadius,
  colorDomain: null,
  colorRange: DEFAULT_COLOR_RANGE,
  colorScaleType: SCALE_TYPES.quantize,
  radiusScaleType: SCALE_TYPES.sqrt,
  radiusRange: defaultRadiusRange,
  getPosition: {type: 'accessor', value: x => { throw new Error("STUB"); }},
  getColorValue: {type: 'accessor', value: defaultGetColorValue},
  getRadiusValue: {type: 'accessor', value: defaultGetRadiusValue}
};

interface ClusterLayerState {
  cpuAggregator: CPUAggregator;
  aggregatorState: CPUAggregator['state'];
}

export default class ClusterLayer extends CompositeLayer {
  initializeState() {
      throw new Error("STUB");
  }

  updateState({
    oldProps,
    props,
    changeFlags
  }: {
    oldProps: Record<string, any>;
    props: Record<string, any>;
    changeFlags: Record<string, any>;
  }) {
      throw new Error("STUB");
  }

  getPickingInfo({info}: GetPickingInfoParams): PickingInfo {
      throw new Error("STUB");
  }

  _getSublayerUpdateTriggers() {
      throw new Error("STUB");
  }

  _getSubLayerAccessors() {
      throw new Error("STUB");
  }

  renderLayers() {
      throw new Error("STUB");
  }
}

ClusterLayer.layerName = 'ClusterLayer';
ClusterLayer.defaultProps = defaultProps;
