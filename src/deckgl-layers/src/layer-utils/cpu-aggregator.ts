// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

/* eslint-disable guard-for-in */
import {console as Console} from 'global/window';

import {aggregate} from '@kepler.gl/utils';
import {AGGREGATION_TYPES, SCALE_FUNC} from '@kepler.gl/constants';
import {RGBAColor} from '@kepler.gl/types';
import type ClusterBuilder from './cluster-utils';

const AGGREGATION_OPERATION = {
  SUM: 'SUM' as const,
  MEAN: 'MEAN' as const,
  MIN: 'MIN' as const,
  MAX: 'MAX' as const,
  COUNT: 'COUNT' as const
};

const MAX_32_BIT_FLOAT = 3.402823466e38;

interface Bin {
  points: Record<string, unknown>[];
  filteredPoints?: Record<string, unknown>[] | null;
  index?: number;
}

interface AggregatedBin {
  i: number;
  value: number;
  counts: number;
}

const defaultGetValue = (points: Record<string, unknown>[]) => { throw new Error("STUB"); };
const defaultGetPoints = (bin: Bin) => { throw new Error("STUB"); };
const defaultGetIndex = (bin: Bin) => { throw new Error("STUB"); };
const ascending = (a: number, b: number) => (a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN);

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function getQuantileDomain(data: AggregatedBin[], valueAccessor: (d: AggregatedBin) => number) {
  return data.map(valueAccessor).sort(ascending);
}

function getOrdinalDomain(data: AggregatedBin[], valueAccessor: (d: AggregatedBin) => number) {
  return [...new Set(data.map(valueAccessor))];
}

class BinSorter {
  maxCount!: number;
  maxValue!: number;
  minValue!: number;
  totalCount!: number;
  aggregatedBins: AggregatedBin[];
  sortedBins!: AggregatedBin[];
  binMap: Record<number, AggregatedBin>;

  constructor(bins: Bin[] = [], props: Record<string, any> = {}) {
      throw new Error("STUB");
  }

  _getAggregatedBins(bins: Bin[], props: Record<string, any>): AggregatedBin[] {
      throw new Error("STUB");
  }

  _updateMinMaxValues() {
      throw new Error("STUB");
  }

  _getBinMap() {
      throw new Error("STUB");
  }

  _percentileToIndex(percentileRange: number[]) {
      throw new Error("STUB");
  }

  getValueDomainByScale(scale: string, [lower = 0, upper = 100]: number[] = []) {
      throw new Error("STUB");
  }

  _getScaleDomain(scaleType: string, [lowerIdx, upperIdx]: number[]) {
      throw new Error("STUB");
  }

  getValueRange(percentileRange?: number[]) {
      throw new Error("STUB");
  }
}

export type UpdaterType = (this: CPUAggregator, step, props, dimensionUpdater) => void;
export type BindedUpdaterType = () => void;
export type AggregatedUpdaterType = (
  this: CPUAggregator,
  step,
  props,
  aggregation,
  aggregationParams
) => void;
export type BindedAggregatedUpdaterType = (aggregationParams) => void;

export type UpdateStepsType = {
  key: string;
  triggers: {
    [key: string]: {
      prop: string;
      updateTrigger?: string;
    };
  };
  onSet?: {
    props: string;
  };
  updater: UpdaterType;
};

export type DimensionType<ValueType = any> = {
  key: string;
  accessor: string;
  getPickingInfo: (dimensionState, cell, layerProps?) => any;
  nullValue: ValueType;
  updateSteps: UpdateStepsType[];
  getSubLayerAccessor;
};

export type AggregationUpdateStepsType = {
  key: string;
  triggers: {
    [key: string]: {
      prop: string;
      updateTrigger?: string;
    };
  };
  updater: AggregatedUpdaterType;
};

export type AggregationType = {
  key: string;
  updateSteps: AggregationUpdateStepsType[];
};

export const DECK_AGGREGATION_MAP = {
  [AGGREGATION_OPERATION.SUM]: AGGREGATION_TYPES.sum,
  [AGGREGATION_OPERATION.MEAN]: AGGREGATION_TYPES.average,
  [AGGREGATION_OPERATION.MIN]: AGGREGATION_TYPES.minimum,
  [AGGREGATION_OPERATION.MAX]: AGGREGATION_TYPES.maximum
};

export function getValueFunc(
  aggregation: string,
  accessor: (d: Record<string, unknown>) => number
) {
    throw new Error("STUB");
}

export function getScaleFunctor(scaleType: string) {
    throw new Error("STUB");
}

function nop() {
    throw new Error("STUB");
}

export function getGetValue(this: CPUAggregator, step, props, dimensionUpdater) {
    throw new Error("STUB");
}

export function getDimensionSortedBins(this: CPUAggregator, step, props, dimensionUpdater) {
    throw new Error("STUB");
}

export function getDimensionValueDomain(this: CPUAggregator, step, props, dimensionUpdater) {
    throw new Error("STUB");
}

export function getDimensionScale(this: CPUAggregator, step, props, dimensionUpdater) {
    throw new Error("STUB");
}

function normalizeResult(
  result: {
    hexagons?: Record<string, unknown>[];
    layerData?: Record<string, unknown>[];
    data?: Record<string, unknown>[];
  } = {}
) {
    throw new Error("STUB");
}

export function getAggregatedData(
  this: CPUAggregator,
  step,
  props,
  aggregation,
  aggregationParams
) {
    throw new Error("STUB");
}

export const defaultAggregation: AggregationType = {
  key: 'position',
  updateSteps: [
    {
      key: 'aggregate',
      triggers: {
        cellSize: {
          prop: 'cellSize'
        },
        position: {
          prop: 'getPosition',
          updateTrigger: 'getPosition'
        },
        aggregator: {
          prop: 'gridAggregator'
        }
      },
      updater: getAggregatedData
    }
  ]
};

function getSubLayerAccessor(
  dimensionState: {sortedBins: BinSorter; scaleFunc: ReturnType<typeof getScaleFunctor>},
  dimension: DimensionType
) {
    throw new Error("STUB");
}

export const defaultColorDimension: DimensionType<RGBAColor> = {
  key: 'fillColor',
  accessor: 'getFillColor',
  getPickingInfo: (dimensionState, cell) => {
      throw new Error("STUB");
  },
  nullValue: [0, 0, 0, 0],
  updateSteps: [
    {
      key: 'getValue',
      triggers: {
        value: {
          prop: 'getColorValue',
          updateTrigger: 'getColorValue'
        },
        weight: {
          prop: 'getColorWeight',
          updateTrigger: 'getColorWeight'
        },
        aggregation: {
          prop: 'colorAggregation'
        }
      },
      updater: getGetValue
    },
    {
      key: 'getBins',
      triggers: {
        _filterData: {
          prop: '_filterData',
          updateTrigger: '_filterData'
        }
      },
      updater: getDimensionSortedBins
    },
    {
      key: 'getDomain',
      triggers: {
        lowerPercentile: {
          prop: 'lowerPercentile'
        },
        upperPercentile: {
          prop: 'upperPercentile'
        },
        scaleType: {prop: 'colorScaleType'}
      },
      updater: getDimensionValueDomain
    },
    {
      key: 'getScaleFunc',
      triggers: {
        domain: {prop: 'colorDomain'},
        range: {prop: 'colorRange'},
        scaleType: {prop: 'colorScaleType'}
      },
      onSet: {
        props: 'onSetColorDomain'
      },
      updater: getDimensionScale
    }
  ],
  getSubLayerAccessor
};

export const defaultElevationDimension: DimensionType<number> = {
  key: 'elevation',
  accessor: 'getElevation',
  getPickingInfo: (dimensionState, cell) => {
      throw new Error("STUB");
  },
  nullValue: -1,
  updateSteps: [
    {
      key: 'getValue',
      triggers: {
        value: {
          prop: 'getElevationValue',
          updateTrigger: 'getElevationValue'
        },
        weight: {
          prop: 'getElevationWeight',
          updateTrigger: 'getElevationWeight'
        },
        aggregation: {
          prop: 'elevationAggregation'
        }
      },
      updater: getGetValue
    },
    {
      key: 'getBins',
      triggers: {
        _filterData: {
          prop: '_filterData',
          updateTrigger: '_filterData'
        }
      },
      updater: getDimensionSortedBins
    },
    {
      key: 'getDomain',
      triggers: {
        lowerPercentile: {
          prop: 'elevationLowerPercentile'
        },
        upperPercentile: {
          prop: 'elevationUpperPercentile'
        },
        scaleType: {prop: 'elevationScaleType'}
      },
      updater: getDimensionValueDomain
    },
    {
      key: 'getScaleFunc',
      triggers: {
        fixed: {prop: 'elevationFixed'},
        domain: {prop: 'elevationDomain'},
        range: {prop: 'elevationRange'},
        scaleType: {prop: 'elevationScaleType'}
      },
      onSet: {
        props: 'onSetElevationDomain'
      },
      updater: getDimensionScale
    }
  ],
  getSubLayerAccessor
};

export const defaultDimensions = [defaultColorDimension, defaultElevationDimension];

export type CPUAggregatorState = {
  layerData: {data?: Record<string, unknown>[]};
  dimensions: Record<
    string,
    {
      getValue?: (...args: unknown[]) => number;
      sortedBins?: BinSorter;
      valueDomain?: number[];
      scaleFunc?: ((...args: unknown[]) => unknown) & {domain: () => number[]; scaleType?: string};
    }
  >;
  geoJSON?: GeoJSON.FeatureCollection;
  clusterBuilder?: ClusterBuilder;
};

export default class CPUAggregator {
  static getDimensionScale: any;
  state: CPUAggregatorState;
  dimensionUpdaters: {[key: string]: DimensionType};
  aggregationUpdater: AggregationType;

  constructor(
    opts: {
      initialState?: CPUAggregatorState;
      dimensions?: DimensionType[];
      aggregation?: AggregationType;
    } = {}
  ) {
      throw new Error("STUB");
  }

  static defaultDimensions() {
      throw new Error("STUB");
  }

  updateAllDimensions(props: Record<string, any>) {
      throw new Error("STUB");
  }

  updateAggregation(props: Record<string, any>, aggregationParams: Record<string, any>) {
      throw new Error("STUB");
  }

  updateState(
    opts: {
      oldProps: Record<string, any>;
      props: Record<string, any>;
      changeFlags: Record<string, any>;
    },
    aggregationParams: Record<string, any>
  ) {
      throw new Error("STUB");
  }

  // Update private state
  setState(updateObject: Partial<CPUAggregatorState>) {
    this.state = Object.assign({}, this.state, updateObject);
  }

  // Update private state.dimensions
  _setDimensionState(key: string, updateObject: Record<string, any>) {
      throw new Error("STUB");
  }

  _addAggregation(aggregation: AggregationType) {
      throw new Error("STUB");
  }

  _addDimension(dimensions: DimensionType[] = []) {
      throw new Error("STUB");
  }

  _needUpdateStep(
    dimensionStep: UpdateStepsType | AggregationUpdateStepsType,
    oldProps,
    props,
    changeFlags
  ) {
      throw new Error("STUB");
  }

  _accumulateUpdaters<UpdaterObjectType extends DimensionType | AggregationType>(
    step,
    props,
    dimension: UpdaterObjectType
  ) {
      throw new Error("STUB");
  }

  _getAllUpdaters<UpdaterObjectType extends DimensionType | AggregationType>(
    dimension: UpdaterObjectType,
    oldProps,
    props,
    changeFlags
  ) {
      throw new Error("STUB");
  }

  _getAggregationChanges(
    oldProps: Record<string, any>,
    props: Record<string, any>,
    changeFlags: Record<string, any>
  ) {
      throw new Error("STUB");
  }

  _getDimensionChanges(
    oldProps: Record<string, any>,
    props: Record<string, any>,
    changeFlags: Record<string, any>
  ) {
      throw new Error("STUB");
  }

  getUpdateTriggers(props: Record<string, any>) {
      throw new Error("STUB");
  }

  getPickingInfo({info}: {info: Record<string, any>}, layerProps: Record<string, any>) {
      throw new Error("STUB");
  }

  getAccessor(dimensionKey: string, layerProps: Record<string, any>) {
      throw new Error("STUB");
  }
}

CPUAggregator.getDimensionScale = getDimensionScale;
