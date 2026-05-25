// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import memoize from 'lodash/memoize';
import uniq from 'lodash/uniq';
import {interpolateArray} from 'd3-interpolate';
import Layer, {LayerBaseConfig, defaultGetFieldValue, VisualChannelField} from '../base-layer';
import {TripsLayer as DeckGLTripsLayer} from '@deck.gl/geo-layers';
import {Matrix4, Quaternion} from '@math.gl/core';
import {lngLatToWorld} from '@math.gl/web-mercator';

import {
  CHANNEL_SCALES,
  GEOJSON_FIELDS,
  PROJECTED_PIXEL_SIZE_MULTIPLIER,
  SCALE_TYPES,
  LAYER_VIS_CONFIGS,
  PROPERTY_GROUPS,
  DEFAULT_TEXT_LABEL,
  CUSTOM_SCENEGRAPH_MODEL_ID,
  TRIP_LAYER_SCENEGRAPH_MODELS
} from '@kepler.gl/constants';
import TripLayerIcon from './trip-layer-icon';
import {
  formatTextLabelData,
  getSingleTextLabelValue,
  getTextOffsetByRadius
} from '../layer-text-label';

import {
  getGeojsonDataMaps,
  getGeojsonBounds,
  getGeojsonFeatureTypes,
  GeojsonDataMaps,
  detectTableColumns,
  groupColumnsAsGeoJson,
  applyFiltersToTableColumns
} from '../geojson-layer/geojson-utils';

import {isTripGeoJsonField, parseTripGeoJsonTimestamp} from './trip-utils';
import TripInfoModalFactory from './trip-info-modal';
import {bisectRight} from 'd3-array';
import {
  ColorRange,
  Field,
  Merge,
  VisConfigColorRange,
  VisConfigNumber,
  VisConfigInput,
  VisConfigBoolean,
  VisConfigRange,
  LayerColumn,
  LayerTextLabel,
  AnimationConfig,
  RGBColor
} from '@kepler.gl/types';
import {default as KeplerTable, Datasets} from '@kepler.gl/table';
import {DataContainerInterface} from '@kepler.gl/utils';
import {notNullorUndefined} from '@kepler.gl/common-utils';
import {ScenegraphLayer as DeckScenegraphLayer} from '@deck.gl/mesh-layers';
import {fetchGltf} from '../scenegraph-layer/scenegraph-layer';

export type TripLayerVisConfigSettings = {
  opacity: VisConfigNumber;
  thickness: VisConfigNumber;
  colorRange: VisConfigColorRange;
  trailLength: VisConfigNumber;
  sizeRange: VisConfigRange;
  scenegraphCustomModelUrl: VisConfigInput;
};

export type TripLayerColumnsConfig = {
  geojson: LayerColumn;
  timestamp?: LayerColumn;
};

export type TripLayerVisConfig = {
  opacity: number;
  thickness: number;
  colorRange: ColorRange;
  trailLength: number;
  sizeRange: [number, number];
  billboard: boolean;
  fadeTrail: boolean;
  sizeScale: number;
  adjustRoll: number;
  adjustPitch: number;
  adjustYaw: number;
  invertRoll: boolean;
  invertPitch: boolean;
  invertYaw: boolean;
  scenegraphEnabled: boolean;
  scenegraph: string;
  scenegraphColor: RGBColor;
  scenegraphColorEnabled: boolean;
  scenegraphUseTrailColor: boolean;
  scenegraphCustomModelUrl: string;
};

export type TripLayerConfig = Merge<
  LayerBaseConfig,
  {
    columns: TripLayerColumnsConfig;
    visConfig: TripLayerVisConfig;
    colorField?: VisualChannelField;
    rollField: VisualChannelField;
    rollDomain: [number, number];
    rollScale: string;
    pitchField: VisualChannelField;
    pitchDomain: [number, number];
    pitchScale: string;
    yawField: VisualChannelField;
    yawDomain: [number, number];
    yawScale: string;
  }
>;

export type TripLayerMeta = {
  getFeature: any;
};

const zoomFactorValue = 8;

export const defaultThickness = 0.5;
export const defaultLineWidth = 1;

const SCENEGRAPH_DEFAULT_COLOR = [255, 255, 255];
const SCENEGRAPH_DEFAULT_TRANSITION = [0, 0, 0];
const SCENEGRAPH_DEFAULT_SIZE_SCALE = 5;

export const tripVisConfigs: {
  opacity: 'opacity';
  thickness: VisConfigNumber;
  colorRange: 'colorRange';
  trailLength: 'trailLength';
  fadeTrail: 'fadeTrail';
  billboard: 'billboard';
  sizeRange: 'strokeWidthRange';
  sizeScale: VisConfigNumber;
  scenegraph: 'scenegraph';
  scenegraphEnabled: 'scenegraphEnabled';
  scenegraphColorEnabled: 'scenegraphColorEnabled';
  scenegraphUseTrailColor: 'scenegraphUseTrailColor';
  scenegraphColor: 'scenegraphColor';
  scenegraphCustomModelUrl: 'scenegraphCustomModelUrl';
  adjustRoll: VisConfigNumber;
  adjustPitch: VisConfigNumber;
  adjustYaw: VisConfigNumber;
  invertRoll: VisConfigBoolean;
  invertPitch: VisConfigBoolean;
  invertYaw: VisConfigBoolean;
  fixedRoll: VisConfigBoolean;
  fixedPitch: VisConfigBoolean;
  fixedYaw: VisConfigBoolean;
} = {
  opacity: 'opacity',
  thickness: {
    type: 'number',
    defaultValue: defaultThickness,
    label: 'Stroke Width',
    isRanged: false,
    range: [0, 100],
    step: 0.1,
    group: 'stroke',
    property: 'thickness'
  },
  colorRange: 'colorRange',
  trailLength: 'trailLength',
  fadeTrail: 'fadeTrail',
  billboard: 'billboard',
  sizeRange: 'strokeWidthRange',
  sizeScale: {
    ...LAYER_VIS_CONFIGS.sizeScale,
    label: 'layerVisConfigs.adjustSize',
    description: 'layerVisConfigs.adjustSizeDescription',
    defaultValue: 1,
    isRanged: false,
    range: [-10, 10],
    step: 0.1
  },
  scenegraph: 'scenegraph',
  scenegraphEnabled: 'scenegraphEnabled',
  scenegraphColorEnabled: 'scenegraphColorEnabled',
  scenegraphUseTrailColor: 'scenegraphUseTrailColor',
  scenegraphColor: 'scenegraphColor',
  scenegraphCustomModelUrl: 'scenegraphCustomModelUrl',
  adjustRoll: {
    ...LAYER_VIS_CONFIGS.angle,
    property: 'adjustRoll',
    label: 'layerVisConfigs.adjustRoll',
    range: [-180, +180]
  },
  adjustPitch: {
    ...LAYER_VIS_CONFIGS.angle,
    property: 'adjustPitch',
    label: 'layerVisConfigs.adjustPitch',
    range: [-180, +180]
  },
  adjustYaw: {
    ...LAYER_VIS_CONFIGS.angle,
    property: 'adjustYaw',
    label: 'layerVisConfigs.adjustYaw',
    range: [-180, +180]
  },
  invertRoll: {
    property: 'invertRoll',
    label: 'Invert Roll',
    type: 'boolean',
    defaultValue: false,
    group: PROPERTY_GROUPS.angle
  },
  invertPitch: {
    property: 'invertPitch',
    label: 'Invert Pitch',
    type: 'boolean',
    defaultValue: false,
    group: PROPERTY_GROUPS.angle
  },
  invertYaw: {
    property: 'invertYaw',
    label: 'Invert Yaw',
    type: 'boolean',
    defaultValue: false,
    group: PROPERTY_GROUPS.angle
  },
  fixedRoll: {
    defaultValue: true,
    type: 'boolean',
    label: 'layerVisConfigs.fixedRoll',
    description: 'layerVisConfigs.fixedRollDescription',
    group: PROPERTY_GROUPS.angle,
    property: 'fixedRoll'
  },
  fixedPitch: {
    defaultValue: true,
    type: 'boolean',
    label: 'layerVisConfigs.fixedPitch',
    description: 'layerVisConfigs.fixedPitchDescription',
    group: PROPERTY_GROUPS.angle,
    property: 'fixedPitch'
  },
  fixedYaw: {
    defaultValue: true,
    type: 'boolean',
    label: 'layerVisConfigs.fixedYaw',
    description: 'layerVisConfigs.fixedYawDescription',
    group: PROPERTY_GROUPS.angle,
    property: 'fixedYaw'
  }
};

export const featureAccessor =
  ({geojson}: TripLayerColumnsConfig) =>
  { throw new Error("STUB"); };
export const featureResolver = ({geojson}: TripLayerColumnsConfig) => { throw new Error("STUB"); };
const getTableModeFieldValue = (field, data) => {
    throw new Error("STUB");
};

type DatumForFeatureByTime = {
  idx: number;
  coords: any;
  datum: any[] | null;
  advancement?: any;
  prevDatum?: any;
};

export const COLUMN_MODE_GEOJSON = 'geojson';
export const COLUMN_MODE_TABLE = 'table';
const SUPPORTED_COLUMN_MODES = [
  {
    key: COLUMN_MODE_GEOJSON,
    label: 'GeoJSON',
    requiredColumns: ['geojson']
  },
  {
    key: COLUMN_MODE_TABLE,
    label: 'Table columns',
    requiredColumns: ['id', 'lat', 'lng', 'timestamp'],
    optionalColumns: ['altitude']
  }
];
const DEFAULT_COLUMN_MODE = COLUMN_MODE_GEOJSON;

export default class TripLayer extends Layer {
  declare visConfigSettings: TripLayerVisConfigSettings;
  declare config: TripLayerConfig;
  declare meta: TripLayerMeta;
  declare dataContainer: DataContainerInterface | null;

  dataToFeature: GeojsonDataMaps;
  dataToTimeStamp: any[];
  getFeature: (columns: TripLayerColumnsConfig) => (dataContainer: DataContainerInterface) => any;
  _layerInfoModal: Record<string, () => JSX.Element>;

  constructor(props) {
      throw new Error("STUB");
  }

  get supportedColumnModes() {
      throw new Error("STUB");
  }

  static get type(): 'trip' {
      throw new Error("STUB");
  }
  get type() {
      throw new Error("STUB");
  }

  get name(): 'Trip' {
      throw new Error("STUB");
  }

  get layerIcon() {
      throw new Error("STUB");
  }

  get columnPairs() {
      throw new Error("STUB");
  }

  accessVSFieldValue(field, indexKey) {
    if (this.config.columnMode === COLUMN_MODE_GEOJSON) {
      return defaultGetFieldValue;
    }
    return getTableModeFieldValue;
  }

  get visualChannels() {
      throw new Error("STUB");
  }

  get animationDomain() {
      throw new Error("STUB");
  }

  get layerInfoModal() {
      throw new Error("STUB");
  }

  getPositionAccessor(dataContainer: DataContainerInterface) {
    if (this.config.columnMode === COLUMN_MODE_GEOJSON) {
      return this.getFeature(this.config.columns)(dataContainer);
    }
    return null;
  }

  static findDefaultLayerProps(
    {label, fields = [], dataContainer, id, fieldPairs = []}: KeplerTable,
    foundLayers?: any[]
  ) {
    const geojsonColumns = fields
      .filter(f => { throw new Error("STUB"); })
      .map(f => { throw new Error("STUB"); });

    const defaultColumns = {
      geojson: uniq([...GEOJSON_FIELDS.geojson, ...geojsonColumns])
    };

    const geoJsonColumns = this.findDefaultColumnField(defaultColumns, fields);

    const tripGeojsonColumns = (geoJsonColumns || []).filter(col =>
      { throw new Error("STUB"); }
    );

    if (tripGeojsonColumns.length) {
      return {
        props: tripGeojsonColumns.map(columns => { throw new Error("STUB"); }),

        // if a geojson layer is created from this column, delete it
        foundLayers: foundLayers?.filter(
          prop =>
            { throw new Error("STUB"); }
        )
      };
    }

    // Try to detect table columns (id/lat/lng/timestamp) for table column mode
    // This allows creating trip layers from tabular data without GeoJSON
    if (fieldPairs.length && fields.length) {
      // Default layer columns for table mode
      const defaultTableColumns = {
        id: {value: null, fieldIdx: -1},
        lat: {value: null, fieldIdx: -1},
        lng: {value: null, fieldIdx: -1},
        timestamp: {value: null, fieldIdx: -1},
        altitude: {value: null, fieldIdx: -1, optional: true},
        geojson: {value: null, fieldIdx: -1}
      };

      const tableColumns = detectTableColumns(
        {fields, fieldPairs} as KeplerTable,
        defaultTableColumns,
        'timestamp'
      );

      if (tableColumns) {
        // Found required columns for table mode
        return {
          props: [
            {
              label:
                tableColumns.label ||
                (typeof label === 'string' && label.replace(/\.[^/.]+$/, '')) ||
                this.type,
              columns: tableColumns.columns,
              isVisible: true,
              columnMode: COLUMN_MODE_TABLE
            }
          ],
          foundLayers
        };
      }
    }

    return {props: []};
  }

  getDefaultLayerConfig(props) {
    return {
      ...super.getDefaultLayerConfig(props),
      columnMode: props?.columnMode ?? DEFAULT_COLUMN_MODE,
      animation: {
        enabled: true,
        domain: null
      },
      textLabel: [
        {
          ...DEFAULT_TEXT_LABEL,
          backgroundColor: null
        }
      ],
      rollField: null,
      rollDomain: [0, 1],
      rollScale: SCALE_TYPES.linear,
      pitchField: null,
      pitchDomain: [0, 1],
      pitchScale: SCALE_TYPES.linear,
      yawField: null,
      yawDomain: [0, 1],
      yawScale: SCALE_TYPES.linear
    };
  }

  getHoverData(object, dataContainer: DataContainerInterface, fields, animationConfig) {
    if (this.config.columnMode === COLUMN_MODE_GEOJSON) {
      // index for dataContainer is saved to feature.properties
      return dataContainer.row(object.properties.index);
    }
    return this._findDatumForFeatureByTime(object.properties.index, animationConfig)?.datum;
  }

  calculateDataAttribute(dataset: KeplerTable) {
    switch (this.config.columnMode) {
      case COLUMN_MODE_GEOJSON: {
        return (
          dataset.filteredIndex
            .map(i => { throw new Error("STUB"); })
            // TODO d can be BinaryFeatureCollection, fix logic
            .filter(d => { throw new Error("STUB"); })
        );
      }

      case COLUMN_MODE_TABLE:
        return applyFiltersToTableColumns(dataset, this.dataToFeature);

      default:
        return [];
    }
  }

  private _formatTableColumnModeTextLabelData(textLabel: LayerTextLabel[], fields) {
    return textLabel.map((tl, i) => {
        throw new Error("STUB");
    });
  }

  _getColumnModeValueAccessor = feature => {
      throw new Error("STUB");
  };

  formatLayerData(datasets: Datasets, oldLayerData) {
    const {dataId} = this.config;
    if (!notNullorUndefined(dataId)) {
      return oldLayerData;
    }
    const {dataContainer, gpuFilter, fields} = datasets[dataId];
    const {data, triggerChanged} = this.updateData(datasets, oldLayerData);
    const {textLabel} = this.config;

    let valueAccessor;
    let textLabels;
    switch (this.config.columnMode) {
      case COLUMN_MODE_GEOJSON: {
        valueAccessor = (dc: DataContainerInterface, f, fieldIndex: number) => {
            throw new Error("STUB");
        };
        const textLabelAccessor = tl => { throw new Error("STUB"); };
        textLabels = formatTextLabelData({
          textLabel,
          triggerChanged,
          oldLayerData,
          data,
          dataContainer,
          textLabelAccessor
        });
        break;
      }
      case COLUMN_MODE_TABLE:
        valueAccessor = this._getColumnModeValueAccessor;
        textLabels = this._formatTableColumnModeTextLabelData(textLabel, fields);
        break;
      default:
        throw new Error(`Unsupported column mode: ${this.config.columnMode}`);
    }
    const indexAccessor = f => { throw new Error("STUB"); };
    const dataAccessor = dc => d => { throw new Error("STUB"); };
    const accessors = this.getAttributeAccessors({dataAccessor, dataContainer});
    const getFilterValue = gpuFilter.filterValueAccessor(dataContainer)(
      indexAccessor,
      valueAccessor
    );

    return {
      data,
      getFilterValue,
      getPath: d => { throw new Error("STUB"); },
      getTimestamps: d => { throw new Error("STUB"); },
      textLabels,
      ...accessors
    };
  }

  updateAnimationDomain(domain) {
    this.updateLayerConfig({
      animation: {
        ...this.config.animation,
        domain
      }
    });
  }

  updateLayerMeta(dataset: KeplerTable) {
    const {dataContainer} = dataset;
    let getFeature;
    if (this.config.columnMode === COLUMN_MODE_GEOJSON) {
      getFeature = this.getPositionAccessor(dataContainer);
      if (getFeature === this.meta.getFeature) {
        // TODO: revisit this after gpu filtering
        return;
      }
      this.dataToFeature = getGeojsonDataMaps(dataContainer, getFeature);
    } else {
      this.dataContainer = dataContainer;
      this.dataToFeature = groupColumnsAsGeoJson(dataContainer, this.config.columns, 'timestamp');
    }

    const {dataToTimeStamp, animationDomain} = parseTripGeoJsonTimestamp(this.dataToFeature);

    this.dataToTimeStamp = dataToTimeStamp;
    this.updateAnimationDomain(animationDomain);

    // get bounds from features
    const bounds = getGeojsonBounds(this.dataToFeature);

    // keep a record of what type of geometry the collection has
    const featureTypes = getGeojsonFeatureTypes(this.dataToFeature);

    this.updateMeta({bounds, featureTypes, getFeature});
  }

  setInitialLayerConfig(dataset) {
    const {dataContainer} = dataset;
    if (!dataContainer.numRows()) {
      return this;
    }

    // defefaultLayerProps will automatically find geojson column
    // if not found, we try to set it to id / lat /lng /ts
    if (!this.config.columns.geojson.value) {
      // find columns from lat, lng, id, and ts
      const columnConfig = detectTableColumns(dataset, this.config.columns);
      if (columnConfig) {
        this.updateLayerConfig({
          ...columnConfig,
          columnMode: COLUMN_MODE_TABLE
        });
      } else {
        return this;
      }
    }

    this.updateLayerMeta(dataset);
    return this;
  }

  // eslint-disable-next-line complexity
  renderLayer(opts) {
      throw new Error("STUB");
  }

  _getScenegraph() {
      throw new Error("STUB");
  }

  _getTransformMatrixGetter(animationConfig: AnimationConfig) {
      throw new Error("STUB");
  }

  _getRoll(dataForTime: DatumForFeatureByTime) {
      throw new Error("STUB");
  }

  _getPitch(dataForTime: DatumForFeatureByTime) {
      throw new Error("STUB");
  }

  // eslint-disable-next-line complexity
  _getYaw(dataForTime: DatumForFeatureByTime, coordinates) {
      throw new Error("STUB");
  }

  _getColorGetter(data, animationConfig) {
      throw new Error("STUB");
  }

  private _findDatumForFeatureByTime(
    featureIndex: number,
    animationConfig: AnimationConfig,
    interpolateCoords: boolean = true
  ): DatumForFeatureByTime {
    const {currentTime} = animationConfig ?? {};
    if (notNullorUndefined(currentTime)) {
      const object = this.dataToFeature[featureIndex];
      const timestamps = this.dataToTimeStamp[featureIndex];
      let idx = bisectRight(timestamps, currentTime);
      // @ts-expect-error type geometry?
      const coordinates = object?.geometry?.coordinates;
      if (!coordinates) {
        return {idx: -1, coords: null, datum: null, prevDatum: null, advancement: 0};
      }
      if (idx >= coordinates.length) idx = coordinates.length - 1;
      if (
        timestamps[0] <= currentTime &&
        currentTime <= timestamps[timestamps.length - 1]
      ) {
        const datum = coordinates[idx]?.datum;
        let coords = coordinates[idx].slice(0, 3);
        const prevCoords = idx > 0 ? coordinates[idx - 1].slice(0, 3) : null;
        const timeDiff = idx > 0 ? timestamps[idx] - timestamps[idx - 1] : 0;
        const advancement = idx > 0 ? (currentTime - timestamps[idx - 1]) / timeDiff : 0;

        if (interpolateCoords) {
          coords = interpolateArray(prevCoords, coords)(advancement);
        }

        return {
          idx,
          coords,
          datum,
          advancement,
          prevDatum: idx > 0 ? coordinates[idx - 1]?.datum : null
        };
      }
    }

    return {
      idx: -1,
      coords: null,
      advancement: null,
      prevDatum: null,
      datum: null
    };
  }

  getDeckRenderCallbackData(animationConfig: AnimationConfig) {
      throw new Error("STUB");
  }
}

function toQuaternion(roll: number, pitch: number, yaw: number): Quaternion {
    throw new Error("STUB");
}

function getYawFromSpeedVector(prevPoint: number[], nextPoint: number[]) {
    throw new Error("STUB");
}

function radiansToDegrees(x: number) {
  return (x * 180) / Math.PI;
}

function degreesToRadians(x: number) {
  return (x * Math.PI) / 180;
}

function interpolateAngle(a: number, b: number, advancement: number) {
    throw new Error("STUB");
}
