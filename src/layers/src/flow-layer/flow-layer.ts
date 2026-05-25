// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {
  ClusterLevel,
  clusterLocations,
  LocalFlowmapDataProvider,
  makeLocationWeightGetter
} from '@flowmap.gl/data';
import {FlowmapLayer, PickingType} from '@flowmap.gl/layers';
import {format as d3Format} from 'd3-format';

import {TOOLTIP_FORMATS, LAYER_VIS_CONFIGS} from '@kepler.gl/constants';
import {DataContainerInterface, maybeHexToGeo, getPositionFromHexValue} from '@kepler.gl/utils';
import {Datasets, KeplerTable} from '@kepler.gl/table';
import {
  ColumnLabels,
  ColumnPairs,
  SupportedColumnMode,
  VisConfigBoolean,
  VisConfigNumber,
  VisConfigSelection,
  MapState
} from '@kepler.gl/types';

import Layer, {LayerBaseConfig, LayerBaseConfigPartial} from '../base-layer';
import {getFilterDataFunc} from '../aggregation-layer';
import {diffUpdateTriggers} from '../layer-update';
import {FindDefaultLayerPropsReturnValue} from '../layer-utils';
import FlowLayerIcon from './flow-layer-icon';

const MAX_CLUSTER_ZOOM_LEVEL = 20;

export type LocationDatum = {
  id: number;
  name: string;
  lon: number;
  lat: number;
};

export type FlowDatum = {
  index: number;
  sourceId: number;
  targetId: number;
  count: number;
};

export type FlowLayerData = {
  locations: LocationDatum[];
  flows: FlowDatum[];
  clusterLevels: ClusterLevel[];
};

const flowmapDataAccessors = {
  getLocationId: (loc: LocationDatum) => { throw new Error("STUB"); },
  getLocationLon: (loc: LocationDatum) => { throw new Error("STUB"); },
  getLocationLat: (loc: LocationDatum) => { throw new Error("STUB"); },
  getLocationName: (loc: LocationDatum) => { throw new Error("STUB"); },
  getFlowOriginId: (flow: FlowDatum) => { throw new Error("STUB"); },
  getFlowDestId: (flow: FlowDatum) => { throw new Error("STUB"); },
  getFlowMagnitude: (flow: FlowDatum) => { throw new Error("STUB"); }
};

export enum FlowLayerColumnMode {
  LAT_LNG = 'LAT_LNG',
  H3 = 'H3'
}

const flowPosAccessor =
  (
    {lat0, lng0, lat1, lng1, sourceH3, targetH3}: Record<string, any>,
    columnMode?: FlowLayerColumnMode | null
  ) =>
  { throw new Error("STUB"); };

const COLUMN_LABELS: ColumnLabels = {
  lat0: 'flow.source.lat',
  lng0: 'flow.source.lng',
  lat1: 'flow.target.lat',
  lng1: 'flow.target.lng',
  sourceName: 'flow.source.name',
  targetName: 'flow.target.name',
  count: 'flow.count',
  sourceH3: 'flow.source.h3',
  targetH3: 'flow.target.h3'
};

const SUPPORTED_COLUMN_MODES: SupportedColumnMode[] = [
  {
    key: FlowLayerColumnMode.LAT_LNG,
    label: 'Lat/Lng',
    requiredColumns: ['lat0', 'lng0', 'lat1', 'lng1'],
    optionalColumns: ['count', 'sourceName', 'targetName']
  },
  {
    key: FlowLayerColumnMode.H3,
    label: 'H3 hexagons',
    requiredColumns: ['sourceH3', 'targetH3'],
    optionalColumns: ['count', 'sourceName', 'targetName']
  }
];

const DEFAULT_COLUMN_MODE = FlowLayerColumnMode.LAT_LNG;

export const FLOW_LINES_RENDERING_MODES = ['straight', 'curved', 'animated-straight'] as const;
export type FlowLinesRenderingMode = (typeof FLOW_LINES_RENDERING_MODES)[number];

export const flowVisConfigs = {
  colorRange: 'colorRange' as const,
  opacity: {
    ...LAYER_VIS_CONFIGS.opacity,
    defaultValue: 1.0
  },
  flowLinesRenderingMode: {
    defaultValue: 'straight',
    type: 'select',
    label: 'layerVisConfigs.flow.renderingMode',
    property: 'flowLinesRenderingMode',
    options: FLOW_LINES_RENDERING_MODES as unknown as string[]
  } as VisConfigSelection,
  flowAdaptiveScalesEnabled: {
    defaultValue: true,
    type: 'boolean',
    label: 'layerVisConfigs.flow.adaptiveScalesEnabled',
    property: 'flowAdaptiveScalesEnabled'
  } as VisConfigBoolean,
  flowFadeEnabled: {
    defaultValue: true,
    type: 'boolean',
    label: 'layerVisConfigs.flow.fadeEnabled',
    property: 'flowFadeEnabled'
  } as VisConfigBoolean,
  flowFadeAmount: {
    defaultValue: 50,
    type: 'number',
    label: 'layerVisConfigs.flow.fadeAmount',
    property: 'flowFadeAmount',
    isRanged: false,
    range: [0, 100],
    step: 1.0
  } as VisConfigNumber,
  maxTopFlowsDisplayNum: {
    defaultValue: 5000,
    type: 'number',
    label: 'layerVisConfigs.flow.maxTopFlowsDisplayNum',
    property: 'maxTopFlowsDisplayNum',
    isRanged: false,
    range: [0, 10000],
    step: 1
  } as VisConfigNumber,
  flowLocationTotalsEnabled: {
    defaultValue: true,
    type: 'boolean',
    label: 'layerVisConfigs.flow.locationTotalsEnabled',
    property: 'flowLocationTotalsEnabled'
  } as VisConfigBoolean,
  flowClusteringEnabled: {
    defaultValue: true,
    type: 'boolean',
    label: 'layerVisConfigs.flow.clusteringEnabled',
    property: 'flowClusteringEnabled'
  } as VisConfigBoolean,
  flowLineThicknessScale: {
    defaultValue: 1,
    type: 'number',
    label: 'layerVisConfigs.flow.lineThicknessScale',
    property: 'flowLineThicknessScale',
    isRanged: false,
    range: [0.1, 5],
    step: 0.1
  } as VisConfigNumber,
  flowLineCurviness: {
    defaultValue: 1,
    type: 'number',
    label: 'layerVisConfigs.flow.lineCurviness',
    property: 'flowLineCurviness',
    isRanged: false,
    range: [0, 2],
    step: 0.1
  } as VisConfigNumber,
  darkBaseMapEnabled: 'darkBaseMapEnabled' as const
};

type Props = ConstructorParameters<typeof Layer>[0];

export default class FlowLayer extends Layer {
  _locationsByLatLon: Record<string, LocationDatum> | null = null;
  _dataProvider: LocalFlowmapDataProvider<LocationDatum, FlowDatum>;
  _lastLayerData: FlowLayerData | null = null;
  _dataVersion = 0;

  constructor(props: Props) {
      throw new Error("STUB");
  }

  get type(): string {
      throw new Error("STUB");
  }

  get isAggregated(): boolean {
      throw new Error("STUB");
  }

  get layerIcon() {
      throw new Error("STUB");
  }

  get columnLabels(): ColumnLabels {
      throw new Error("STUB");
  }

  get columnPairs(): ColumnPairs {
      throw new Error("STUB");
  }

  get supportedColumnModes(): SupportedColumnMode[] {
      throw new Error("STUB");
  }

  static findDefaultLayerProps(): FindDefaultLayerPropsReturnValue {
    return {props: []};
  }

  getDefaultLayerConfig(config: {[key: string]: any}): LayerBaseConfig {
    const defaultLayerConfig = super.getDefaultLayerConfig(config as LayerBaseConfigPartial);

    return {
      ...defaultLayerConfig,
      columnMode: config?.columnMode ?? DEFAULT_COLUMN_MODE
    };
  }

  /**
   * Migrate legacy flowAnimationEnabled/flowCurvedLinesEnabled booleans
   * to the new flowLinesRenderingMode select.
   */
  updateLayerConfig(newConfig: any): FlowLayer {
    if (newConfig?.visConfig) {
      const {flowAnimationEnabled, flowCurvedLinesEnabled, flowLinesRenderingMode, ...rest} =
        newConfig.visConfig;
      if (
        flowLinesRenderingMode === undefined &&
        (flowAnimationEnabled || flowCurvedLinesEnabled)
      ) {
        newConfig = {
          ...newConfig,
          visConfig: {
            ...rest,
            flowLinesRenderingMode: flowCurvedLinesEnabled
              ? 'curved'
              : flowAnimationEnabled
              ? 'animated-straight'
              : 'straight'
          }
        };
      }
    }
    super.updateLayerConfig(newConfig);
    return this;
  }

  getDataProvider(): LocalFlowmapDataProvider<LocationDatum, FlowDatum> {
      throw new Error("STUB");
  }

  getPositionAccessor = (dataContainer: DataContainerInterface): ((d: any) => number[]) =>
    flowPosAccessor(
      this.config.columns,
      this.config.columnMode
        ? FlowLayerColumnMode[this.config.columnMode as keyof typeof FlowLayerColumnMode]
        : null
    )(dataContainer);

  private getSourcePosition = (dataContainer: DataContainerInterface) => { throw new Error("STUB"); };

  private getTargetPosition = (dataContainer: DataContainerInterface) => { throw new Error("STUB"); };

  private static getLatLonKey = ([lon, lat]: number[]) => { throw new Error("STUB"); };

  private getLocationFromPosition = (pos: number[]) =>
    { throw new Error("STUB"); };

  private getMagnitude = (dataContainer: DataContainerInterface) => { throw new Error("STUB"); };

  private getSourceName = (dataContainer: DataContainerInterface, d: {index: number}) => {
      throw new Error("STUB");
  };

  private getTargetName = (dataContainer: DataContainerInterface, d: {index: number}) => {
      throw new Error("STUB");
  };

  updateLayerMeta(dataset: KeplerTable): void {
    const {dataContainer} = dataset;

    const sourceBounds = this.getPointsBounds(dataContainer, this.getSourcePosition(dataContainer));
    const targetBounds = this.getPointsBounds(dataContainer, this.getTargetPosition(dataContainer));

    const bounds =
      targetBounds && sourceBounds
        ? [
            Math.min(sourceBounds[0], targetBounds[0]),
            Math.min(sourceBounds[1], targetBounds[1]),
            Math.max(sourceBounds[2], targetBounds[2]),
            Math.max(sourceBounds[3], targetBounds[3])
          ]
        : sourceBounds || targetBounds;

    this._locationsByLatLon = {};
    let nextId = 1;
    const maybeAddLocation = ([lon, lat]: number[], name: string | null) => {
      if (!this._locationsByLatLon) return;
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
      const latLon = `${lat}:${lon}`;
      const loc = this._locationsByLatLon[latLon];
      if (!loc) {
        const id = nextId++;
        this._locationsByLatLon[latLon] = {
          id,
          name: name ?? `Location#${id}`,
          lat,
          lon
        };
      }
    };

    const getSource = this.getSourcePosition(dataContainer);
    const getTarget = this.getTargetPosition(dataContainer);

    const numRows = dataContainer.numRows();
    for (let i = 0; i < numRows; ++i) {
      const datum = {index: i};
      const sourcePos = getSource(datum);
      const targetPos = getTarget(datum);
      maybeAddLocation(sourcePos, this.getSourceName(dataContainer, datum));
      maybeAddLocation(targetPos, this.getTargetName(dataContainer, datum));
    }

    const locations = Object.values(this._locationsByLatLon);

    const getFlowOriginId = (index: number) =>
      { throw new Error("STUB"); };
    const getFlowDestId = (index: number) =>
      { throw new Error("STUB"); };

    const flowIndices = dataContainer.getPlainIndex();
    const getLocationWeight = makeLocationWeightGetter(flowIndices, {
      getFlowOriginId,
      getFlowDestId,
      getFlowMagnitude: this.getMagnitude(dataContainer)
    });

    const clusterLevels = clusterLocations(locations, flowmapDataAccessors, getLocationWeight, {
      maxZoom: MAX_CLUSTER_ZOOM_LEVEL
    });

    this.updateMeta({bounds, locations, clusterLevels});
  }

  calculateDataAttribute(
    {dataContainer, filteredIndex}: KeplerTable,
    getPosition: (d: any) => number[]
  ): FlowDatum[] {
    const data: FlowDatum[] = [];
    const datum = {index: 0};
    const getSource = this.getSourcePosition(dataContainer);
    const getTarget = this.getTargetPosition(dataContainer);
    const getMag = this.getMagnitude(dataContainer);
    for (let i = 0; i < filteredIndex.length; i++) {
      const index = filteredIndex[i];
      datum.index = index;
      const pos = getPosition(datum);

      if (pos.every(Number.isFinite)) {
        const source = this.getLocationFromPosition(getSource(datum));
        const target = this.getLocationFromPosition(getTarget(datum));
        if (source && target) {
          data.push({
            index,
            sourceId: source.id,
            targetId: target.id,
            count: getMag(datum.index)
          });
        }
      }
    }

    return data;
  }

  private _oldFilterUpdateTriggers: Record<string, any> | null = null;

  formatLayerData(datasets: Datasets, oldLayerData: Record<string, any>): Record<string, any> {
    const {dataId} = this.config;
    if (!dataId) {
      return {};
    }
    const dataset = datasets[dataId];
    const {gpuFilter, dataContainer} = dataset;

    const {data, triggerChanged} = this.updateData(datasets, oldLayerData) as {
      data?: FlowDatum[];
      triggerChanged?: boolean | Record<string, any>;
    };
    const accessors = this.getAttributeAccessors({dataContainer});
    const {filterRange} = gpuFilter;
    const hasFilter = Object.values(filterRange).some(arr => { throw new Error("STUB"); });
    let resultingFlows = data || [];
    if (hasFilter) {
      const filterUpdateTriggers = {
        filterRange: gpuFilter.filterRange,
        ...gpuFilter.filterValueUpdateTriggers
      };
      const dataChanged =
        triggerChanged && typeof triggerChanged === 'object' && triggerChanged.getData;
      const filterChanged =
        this._oldFilterUpdateTriggers === null ||
        diffUpdateTriggers(filterUpdateTriggers, this._oldFilterUpdateTriggers);
      if (filterChanged || dataChanged) {
        const indexAccessor = (d: FlowDatum) => { throw new Error("STUB"); };
        const valueAccessor = (
          dc: DataContainerInterface,
          d: {index: number},
          fieldIndex: number
        ) => dc.valueAt(d.index, fieldIndex);
        const getFilterValue = gpuFilter.filterValueAccessor(dataContainer)(
          indexAccessor,
          valueAccessor
        );
        resultingFlows = resultingFlows.filter(getFilterDataFunc(filterRange, getFilterValue));
      }
      this._oldFilterUpdateTriggers = filterUpdateTriggers;
    }

    const layerData: FlowLayerData = {
      locations: this.meta.locations,
      clusterLevels: this.meta.clusterLevels,
      flows: resultingFlows
    };

    return {
      data,
      layerData,
      ...accessors
    };
  }

  renderLayer(opts: {
    data: any;
    gpuFilter: any;
    objectHovered: any;
    mapState: MapState;
    layerCallbacks: any;
    idx: number;
    visible: boolean;
  }): any[] {
      throw new Error("STUB");
  }

  getHoverData(object: Record<string, any>): {
    object: Record<string, any>;
    fieldValues: Array<{labelMessage: string; value: any}>;
  } | null {
    const fmt = d3Format(TOOLTIP_FORMATS.DECIMAL_COMMA.format);
    switch (object?.type) {
      case PickingType.LOCATION:
        return {
          object,
          fieldValues: [
            {
              labelMessage: 'flow.tooltip.location.name',
              value: object.location.name
            },
            {
              labelMessage: 'flow.tooltip.location.incomingCount',
              value: fmt(object.totals.incomingCount)
            },
            {
              labelMessage: 'flow.tooltip.location.outgoingCount',
              value: fmt(object.totals.outgoingCount)
            },
            {
              labelMessage: 'flow.tooltip.location.internalCount',
              value: fmt(object.totals.internalCount)
            }
          ]
        };
      case PickingType.FLOW:
        return {
          object,
          fieldValues: [
            {
              labelMessage: 'flow.tooltip.flow.sourceName',
              value: object.origin.name
            },
            {
              labelMessage: 'flow.tooltip.flow.targetName',
              value: object.dest.name
            },
            {
              labelMessage: 'flow.tooltip.flow.count',
              value: fmt(object.count)
            }
          ]
        };
      default:
        return null;
    }
  }
}
