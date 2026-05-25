// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {COORDINATE_SYSTEM} from '@deck.gl/core';
import {GeoArrowTextLayer} from '@kepler.gl/deckgl-arrow-layers';
import {DataFilterExtension} from '@deck.gl/extensions';
import {TextLayer} from '@deck.gl/layers';
import {console as Console} from 'global/window';
import keymirror from 'keymirror';
import React from 'react';
import * as arrow from 'apache-arrow';
import DefaultLayerIcon from './default-layer-icon';
import {diffUpdateTriggers} from './layer-update';
import {getSatisfiedColumnMode, FindDefaultLayerPropsReturnValue} from './layer-utils';

import {
  CHANNEL_SCALES,
  CHANNEL_SCALE_SUPPORTED_FIELDS,
  DEFAULT_COLOR_UI,
  DEFAULT_HIGHLIGHT_COLOR,
  DEFAULT_LAYER_LABEL,
  DEFAULT_TEXT_LABEL,
  DataVizColors,
  FIELD_OPTS,
  LAYER_VIS_CONFIGS,
  MAX_GPU_FILTERS,
  NO_VALUE_COLOR,
  PROJECTED_PIXEL_SIZE_MULTIPLIER,
  SCALE_FUNC,
  SCALE_TYPES,
  TEXT_OUTLINE_MULTIPLIER,
  UNKNOWN_COLOR_KEY
} from '@kepler.gl/constants';
import {
  DataContainerInterface,
  DomainQuantiles,
  getApplicationConfig,
  getLatLngBounds,
  getSampleContainerData,
  hasColorMap,
  hexToRgb,
  isPlainObject,
  isDomainStops,
  updateColorRangeByMatchingPalette,
  isArrowTable
} from '@kepler.gl/utils';
import {generateHashId, toArray, notNullorUndefined} from '@kepler.gl/common-utils';
import {Datasets, GpuFilter, KeplerTable} from '@kepler.gl/table';
import {
  AggregatedBin,
  ColorRange,
  ColorUI,
  Field,
  Filter,
  GetVisChannelScaleReturnType,
  LayerVisConfigSettings,
  MapState,
  AnimationConfig,
  KeplerLayer,
  LayerBaseConfig,
  LayerColumns,
  LayerColumn,
  ColumnPairs,
  ColumnLabels,
  SupportedColumnMode,
  FieldPair,
  NestedPartial,
  RGBColor,
  ValueOf,
  VisualChannel,
  VisualChannels,
  VisualChannelDomain,
  VisualChannelField,
  VisualChannelScale
} from '@kepler.gl/types';
import {
  getScaleFunction,
  initializeLayerColorMap,
  getCategoricalColorScale,
  updateCustomColorRangeByColorUI
} from '@kepler.gl/utils';
import memoize from 'lodash/memoize';
import {
  initializeCustomPalette,
  isDomainQuantile,
  getDomainStepsbyZoom,
  getThresholdsFromQuantiles
} from '@kepler.gl/utils';

export type {
  AggregatedBin,
  LayerBaseConfig,
  VisualChannel,
  VisualChannels,
  VisualChannelDomain,
  VisualChannelField,
  VisualChannelScale
};

export type LayerBaseConfigPartial = {dataId: LayerBaseConfig['dataId']} & Partial<LayerBaseConfig>;

export type LayerColorConfig = {
  colorField: VisualChannelField;
  colorDomain: VisualChannelDomain;
  colorScale: VisualChannelScale;
};
export type LayerSizeConfig = {
  // color by size, domain is set by filters, field, scale type
  sizeDomain: VisualChannelDomain;
  sizeScale: VisualChannelScale;
  sizeField: VisualChannelField;
};
export type LayerHeightConfig = {
  heightField: VisualChannelField;
  heightDomain: VisualChannelDomain;
  heightScale: VisualChannelScale;
};
export type LayerStrokeColorConfig = {
  strokeColorField: VisualChannelField;
  strokeColorDomain: VisualChannelDomain;
  strokeColorScale: VisualChannelScale;
};
export type LayerCoverageConfig = {
  coverageField: VisualChannelField;
  coverageDomain: VisualChannelDomain;
  coverageScale: VisualChannelScale;
};
export type LayerRadiusConfig = {
  radiusField: VisualChannelField;
  radiusDomain: VisualChannelDomain;
  radiusScale: VisualChannelScale;
};
export type LayerWeightConfig = {
  weightField: VisualChannelField;
};

export type VisualChannelDescription = {
  label: string;
  measure: string | undefined;
};

type ColumnValidator = (column: LayerColumn, columns: LayerColumns, allFields: Field[]) => boolean;

export type UpdateTriggers = {
  [key: string]: UpdateTrigger;
};
export type UpdateTrigger = {
  [key: string]: any;
};
export type LayerBounds = [number, number, number, number];

/**
 * Approx. number of points to sample in a large data set
 */
export const LAYER_ID_LENGTH = 6;

const MAX_SAMPLE_SIZE = 5000;
const defaultDomain: [number, number] = [0, 1];
const dataFilterExtension = new DataFilterExtension({
  filterSize: MAX_GPU_FILTERS,
  countItems: getApplicationConfig().useOnFilteredItemsChange ?? false
});

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const defaultDataAccessor = dc => { throw new Error("STUB"); };
const identity = d => { throw new Error("STUB"); };
// Can't use fiedValueAccesor because need the raw data to render tooltip
// SHAN: Revisit here
export const defaultGetFieldValue = (field, d) => field.valueAccessor(d);

export const OVERLAY_TYPE_CONST = keymirror({
  deckgl: null,
  mapboxgl: null
});

export const layerColors = Object.values(DataVizColors).map(hexToRgb);
function* generateColor(): Generator<RGBColor> {
  let index = 0;
  while (index < layerColors.length + 1) {
    if (index === layerColors.length) {
      index = 0;
    }
    yield layerColors[index++];
  }
}

export type LayerInfoModal = {
  id: string;
  template: React.FC<void>;
  modalProps: {
    title: string;
  };
};

export const colorMaker = generateColor();

export type BaseLayerConstructorProps = {
  id?: string;
} & LayerBaseConfigPartial;

class Layer implements KeplerLayer {
  id: string;
  meta: Record<string, any>;
  visConfigSettings: {
    [key: string]: ValueOf<LayerVisConfigSettings>;
  };
  config: LayerBaseConfig & Partial<LayerColorConfig & LayerSizeConfig>;
  // TODO: define _oldDataUpdateTriggers
  _oldDataUpdateTriggers: any;

  isValid: boolean;
  errorMessage: string | null;
  filteredItemCount: {
    [deckLayerId: string]: number;
  };

  constructor(props: BaseLayerConstructorProps) {
      throw new Error("STUB");
  }

  get layerIcon(): React.ElementType {
      throw new Error("STUB");
  }

  get overlayType(): keyof typeof OVERLAY_TYPE_CONST {
      throw new Error("STUB");
  }

  get type(): string | null {
      throw new Error("STUB");
  }

  get name(): string | null {
      throw new Error("STUB");
  }

  get isAggregated() {
      throw new Error("STUB");
  }

  get requiredLayerColumns(): string[] {
      throw new Error("STUB");
  }

  get optionalColumns(): string[] {
      throw new Error("STUB");
  }

  get noneLayerDataAffectingProps() {
      throw new Error("STUB");
  }

  get visualChannels(): VisualChannels {
      throw new Error("STUB");
  }

  get columnValidators(): {[key: string]: ColumnValidator} {
      throw new Error("STUB");
  }
  /*
   * Column pairs maps layer column to a specific field pairs,
   * By default, it is set to null
   */
  get columnPairs(): ColumnPairs | null {
      throw new Error("STUB");
  }

  /**
   * Column labels if its different than column key
   */
  get columnLabels(): ColumnLabels | null {
      throw new Error("STUB");
  }

  /*
   * Default point column pairs, can be used for point based layers: point, icon etc.
   */
  get defaultPointColumnPairs(): ColumnPairs {
      throw new Error("STUB");
  }

  /*
   * Default link column pairs, can be used for link based layers: arc, line etc
   */
  get defaultLinkColumnPairs(): ColumnPairs {
      throw new Error("STUB");
  }

  /**
   * Return a React component for to render layer instructions in a modal
   * @returns {object} - an object
   * @example
   *  return {
   *    id: 'iconInfo',
   *    template: IconInfoModal,
   *    modalProps: {
   *      title: 'How to draw icons'
   *   };
   * }
   */
  get layerInfoModal(): LayerInfoModal | Record<string, LayerInfoModal> | null {
      throw new Error("STUB");
  }

  /**
   * Returns which column modes this layer supports
   */
  get supportedColumnModes(): SupportedColumnMode[] | null {
      throw new Error("STUB");
  }

  get supportedDatasetTypes(): string[] | null {
      throw new Error("STUB");
  }

  /*
   * Given a dataset, automatically find props to create layer based on it
   * and return the props and previous found layers.
   * By default, no layers will be found
   */
  static findDefaultLayerProps(
    dataset: KeplerTable,
    foundLayers?: any[]
  ): FindDefaultLayerPropsReturnValue {
    return {props: [], foundLayers};
  }

  /**
   * Given a array of preset required column names
   * found field that has the same name to set as layer column
   *
   * @param {object} defaultFields
   * @param {object[]} allFields
   * @returns {object[] | null} all possible required layer column pairs
   */
  static findDefaultColumnField(defaultFields, allFields) {
    // find all matched fields for each required col
    const requiredColumns = Object.keys(defaultFields).reduce((prev, key) => {
        throw new Error("STUB");
    }, {});

    if (!Object.values(requiredColumns).every(Boolean)) {
      // if any field missing, return null
      return null;
    }

    return this.getAllPossibleColumnPairs(requiredColumns);
  }

  static getAllPossibleColumnPairs(requiredColumns) {
    // for multiple matched field for one required column, return multiple
    // combinations, e. g. if column a has 2 matched, column b has 3 matched
    // 6 possible column pairs will be returned
    const allKeys = Object.keys(requiredColumns);
    const pointers = allKeys.map((k, i) => { throw new Error("STUB"); });
    const countPerKey = allKeys.map(k => { throw new Error("STUB"); });
    // TODO: Better typings
    const pairs: any[] = [];

    /* eslint-disable no-loop-func */
    while (incrementPointers(pointers, countPerKey, pointers.length - 1)) {
      const newPair = pointers.reduce((prev, cuur, i) => {
          throw new Error("STUB");
      }, {});

      pairs.push(newPair);
    }
    /* eslint-enable no-loop-func */

    // recursively increment pointers
    function incrementPointers(pts, counts, index) {
      if (index === 0 && pts[0] === counts[0] - 1) {
        // nothing to increment
        return false;
      }

      if (pts[index] + 1 < counts[index]) {
        pts[index] = pts[index] + 1;
        return true;
      }

      pts[index] = 0;
      return incrementPointers(pts, counts, index - 1);
    }

    return pairs;
  }

  static hexToRgb(c) {
    return hexToRgb(c);
  }

  getDefaultLayerConfig(
    props: LayerBaseConfigPartial
  ): LayerBaseConfig & Partial<LayerColorConfig & LayerSizeConfig> {
    return {
      dataId: props.dataId,
      label: props.label || DEFAULT_LAYER_LABEL,
      color: props.color || colorMaker.next().value,
      // set columns later
      columns: {},
      isVisible: props.isVisible ?? true,
      isConfigActive: props.isConfigActive ?? false,
      highlightColor: props.highlightColor || DEFAULT_HIGHLIGHT_COLOR,
      hidden: props.hidden ?? false,

      // TODO: refactor this into separate visual Channel config
      // color by field, domain is set by filters, field, scale type
      colorField: null,
      colorDomain: [0, 1],
      colorScale: SCALE_TYPES.quantile,

      // color by size, domain is set by filters, field, scale type
      sizeDomain: [0, 1],
      sizeScale: SCALE_TYPES.linear,
      sizeField: null,

      visConfig: {},

      textLabel: [DEFAULT_TEXT_LABEL],

      colorUI: {
        color: DEFAULT_COLOR_UI,
        colorRange: DEFAULT_COLOR_UI
      },
      animation: {enabled: false},
      ...(props.columnMode ? {columnMode: props.columnMode} : {})
    };
  }

  /**
   * Get the description of a visualChannel config
   * @param key
   * @returns
   */
  getVisualChannelDescription(key: string): VisualChannelDescription {
    // e.g. label: Color, measure: Vehicle Type
    const channel = this.visualChannels[key];
    if (!channel) return {label: '', measure: undefined};
    const rangeSettings = this.visConfigSettings[channel.range];
    const fieldSettings = this.config[channel.field];
    const label = rangeSettings?.label;
    return {
      label: typeof label === 'function' ? label(this.config) : label || '',
      measure: fieldSettings
        ? fieldSettings.displayName || fieldSettings.name
        : channel.defaultMeasure
    };
  }

  /**
   * Assign a field to layer column, return column config
   */
  assignColumn(key: string, field: {name: string; fieldIdx: number}): LayerColumns {
    // field value could be null for optional columns
    const update = field
      ? {
          value: field.name,
          fieldIdx: field.fieldIdx
        }
      : {value: null, fieldIdx: -1};

    return {
      ...this.config.columns,
      [key]: {
        ...this.config.columns?.[key],
        ...update
      }
    };
  }

  /**
   * Assign a field pair to column config, return column config
   */
  assignColumnPairs(key: string, fieldPairs: FieldPair): LayerColumns {
    if (!this.columnPairs || !this.columnPairs?.[key]) {
      // should not end in this state
      return this.config.columns;
    }
    // key = 'lat'
    const {pair, fieldPairKey} = this.columnPairs?.[key] || {};

    if (typeof fieldPairKey === 'string' && !fieldPairs[fieldPairKey]) {
      // do not allow `key: undefined` to creep into the `updatedColumn` object
      return this.config.columns;
    }

    // pair = ['lng', 'alt] | 'lng'
    const updatedColumn = {
      ...this.config.columns,
      // @ts-expect-error fieldPairKey can be string[] here?
      [key]: fieldPairs[fieldPairKey]
    };

    const partnerKeys = toArray(pair);
    for (const partnerKey of partnerKeys) {
      if (
        this.config.columns[partnerKey] &&
        this.columnPairs?.[partnerKey] &&
        // @ts-ignore
        fieldPairs[this.columnPairs?.[partnerKey].fieldPairKey]
      ) {
        // @ts-ignore
        updatedColumn[partnerKey] = fieldPairs[this.columnPairs?.[partnerKey].fieldPairKey];
      }
    }

    return updatedColumn;
  }

  /**
   * Calculate a radius zoom multiplier to render points, so they are visible in all zoom level
   * @param {object} mapState
   * @param {number} mapState.zoom - actual zoom
   * @param {number | void} mapState.zoomOffset - zoomOffset when render in the plot container for export image
   * @returns {number}
   */
  getZoomFactor({zoom, zoomOffset = 0}) {
    return Math.pow(2, Math.max(14 - zoom + zoomOffset, 0));
  }

  /**
   * Calculate a elevation zoom multiplier to render points, so they are visible in all zoom level
   * @param {object} mapState
   * @param {number} mapState.zoom - actual zoom
   * @param {number=} mapState.zoomOffset - zoomOffset when render in the plot container for export image
   * @returns {number}
   */
  getElevationZoomFactor({zoom, zoomOffset = 0}: {zoom: number; zoomOffset?: number}): number {
      throw new Error("STUB");
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  formatLayerData(datasets: Datasets, oldLayerData?: unknown, animationConfig?: AnimationConfig) {
    return {};
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  renderLayer(...args: any[]): any[] {
      throw new Error("STUB");
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getHoverData(
    object: any,
    dataContainer: DataContainerInterface,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    fields?: Field[],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    animationConfig?: AnimationConfig,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    hoverInfo?: {index: number}
  ): any {
    if (!object) {
      return null;
    }

    // By default, each entry of layerData should have an index of a row in the original data container.
    // Each layer can implement its own getHoverData method
    return dataContainer.row(object.index);
  }

  getFilteredItemCount(): number | null {
      throw new Error("STUB");
  }
  /**
   * When change layer type, try to copy over layer configs as much as possible
   * @param configToCopy - config to copy over
   * @param visConfigSettings - visConfig settings of config to copy
   * @param datasets - current datasets.
   * @param defaultLayerProps - default layer creation configurations for current layer and datasets.
   */
  assignConfigToLayer(
    configToCopy: LayerBaseConfig & Partial<LayerColorConfig & LayerSizeConfig>,
    visConfigSettings: {[key: string]: ValueOf<LayerVisConfigSettings>},
    datasets?: Datasets,
    defaultLayerProps?: FindDefaultLayerPropsReturnValue | null
  ) {
    // don't deep merge visualChannel field
    // don't deep merge color range, reversed: is not a key by default
    const shallowCopy = ['colorRange', 'strokeColorRange'].concat(
      Object.values(this.visualChannels).map(v => { throw new Error("STUB"); })
    );

    // don't copy over domain and animation
    const notToCopy = ['animation'].concat(Object.values(this.visualChannels).map(v => { throw new Error("STUB"); }));
    // if range is for the same property group copy it, otherwise, not to copy
    Object.values(this.visualChannels).forEach(v => {
        throw new Error("STUB");
    });

    // don't copy over visualChannel range
    const currentConfig = this.config;
    const copied = this.copyLayerConfig(currentConfig, configToCopy, {
      shallowCopy,
      notToCopy
    });

    // update columNode based on new columns
    if (this.config.columnMode && this.supportedColumnModes) {
      const dataset = datasets?.[this.config.dataId];
      // try to find a mode with all requied columns from the source config
      let satisfiedColumnMode = getSatisfiedColumnMode(
        this.supportedColumnModes,
        copied.columns,
        dataset?.fields
      );

      // if no suitable column mode found or no such columMode exists for the layer
      // then try use one of the automatically detected layer configs
      if (!satisfiedColumnMode) {
        const options = [
          ...(defaultLayerProps?.props || []),
          ...(defaultLayerProps?.altProps || [])
        ];
        if (options.length) {
          // Use the first of the default configurations
          const defaultColumnConfig = options[0].columns;

          satisfiedColumnMode = getSatisfiedColumnMode(
            this.supportedColumnModes,
            defaultColumnConfig,
            dataset?.fields
          );

          if (satisfiedColumnMode) {
            copied.columns = {
              ...copied.columns,
              ...defaultColumnConfig
            };
          }
        }
      }

      copied.columnMode = satisfiedColumnMode?.key || copied.columnMode;
    }

    this.updateLayerConfig(copied);
    // validate visualChannel field type and scale types
    Object.keys(this.visualChannels).forEach(channel => {
        throw new Error("STUB");
    });
  }

  /*
   * Recursively copy config over to an empty layer
   * when received saved config, or copy config over from a different layer type
   * make sure to only copy over value to existing keys
   * @param {object} currentConfig - existing config to be override
   * @param {object} configToCopy - new Config to copy over
   * @param {string[]} shallowCopy - array of properties to not to be deep copied
   * @param {string[]} notToCopy - array of properties not to copy
   * @returns {object} - copied config
   */
  copyLayerConfig(
    currentConfig,
    configToCopy,
    {shallowCopy = [], notToCopy = []}: {shallowCopy?: string[]; notToCopy?: string[]} = {}
  ) {
    const copied: {columnMode?: string; columns?: LayerColumns} = {};
    Object.keys(currentConfig).forEach(key => {
        throw new Error("STUB");
    });

    return copied;
  }

  registerVisConfig(layerVisConfigs: {
    [key: string]: keyof LayerVisConfigSettings | ValueOf<LayerVisConfigSettings>;
  }) {
      throw new Error("STUB");
  }

  getLayerColumns(propsColumns = {}) {
    const columnValidators = this.columnValidators || {};
    const required = this.requiredLayerColumns.reduce(
      (accu, key) => { throw new Error("STUB"); },
      {}
    );
    const optional = this.optionalColumns.reduce(
      (accu, key) => { throw new Error("STUB"); },
      {}
    );

    const columns = {...required, ...optional};

    return columns;
  }

  updateLayerConfig<
    LayerConfig extends LayerBaseConfig &
      Partial<LayerColorConfig & LayerSizeConfig> = LayerBaseConfig
  >(newConfig: Partial<LayerConfig>): Layer {
    this.config = {...this.config, ...newConfig};
    return this;
  }

  updateLayerVisConfig(newVisConfig) {
    this.config.visConfig = {...this.config.visConfig, ...newVisConfig};
    return this;
  }

  updateLayerColorUI(prop: string, newConfig: NestedPartial<ColorUI>): Layer {
    const {colorUI: previous, visConfig} = this.config;

    if (!isPlainObject(newConfig) || typeof prop !== 'string') {
      return this;
    }

    const colorUIProp = Object.entries(newConfig).reduce((accu, [key, value]) => {
        throw new Error("STUB");
    }, previous[prop] || DEFAULT_COLOR_UI);

    const colorUI = {
      ...previous,
      [prop]: colorUIProp
    };

    this.updateLayerConfig({colorUI});
    // if colorUI[prop] is colorRange
    const isColorRange = visConfig[prop] && visConfig[prop].colors;

    if (isColorRange) {
      // if open dropdown and prop is color range
      // Automatically set colorRangeConfig's step and reversed
      this.updateColorUIByColorRange(newConfig, prop);

      // if changes in UI is made to 'reversed', 'steps' or steps
      // update current layer colorRange
      this.updateColorRangeByColorUI(newConfig, previous, prop);

      // if set colorRangeConfig to custom
      // initiate customPalette to be edited in the ui
      this.updateCustomPalette(newConfig, previous, prop);
    }

    return this;
  }

  // if set colorRangeConfig to custom palette or custom breaks
  // initiate customPalette to be edited in the ui
  updateCustomPalette(newConfig, previous, prop) {
    if (!newConfig.colorRangeConfig?.custom && !newConfig.colorRangeConfig?.customBreaks) {
      return;
    }

    if (newConfig.customPalette) {
      // if new config also set customPalette, no need to initiate new
      return;
    }
    const {colorUI, visConfig} = this.config;

    if (!visConfig[prop]) return;
    // make copy of current color range to customPalette
    let customPalette = {
      ...visConfig[prop]
    };

    if (newConfig.colorRangeConfig.customBreaks && !customPalette.colorMap) {
      // find visualChanel
      const visualChannels = this.visualChannels;
      const channelKey = Object.keys(visualChannels).find(
        key => { throw new Error("STUB"); }
      );
      if (!channelKey) {
        // should never happn
        Console.warn(`updateColorUI: Can't find visual channel which range is ${prop}`);
        return;
      }
      // add name|type|category to updateCustomPalette if customBreaks, so that
      // colors will not be override as well when inverse palette with custom break
      // initiate colorMap from current scale

      const colorMap = initializeLayerColorMap(this, visualChannels[channelKey]);
      customPalette = initializeCustomPalette(visConfig[prop], colorMap);
    } else if (newConfig.colorRangeConfig.custom) {
      customPalette = initializeCustomPalette(visConfig[prop]);
    }

    this.updateLayerConfig({
      colorUI: {
        ...colorUI,
        [prop]: {
          ...colorUI[prop],
          customPalette
        }
      }
    });
  }

  /**
   * if open dropdown and prop is color range
   * Automatically set colorRangeConfig's step and reversed
   * @param {*} newConfig
   * @param {*} prop
   */
  updateColorUIByColorRange(newConfig, prop) {
    const {colorUI, visConfig} = this.config;

    // when custom palette adds/removes step, the number in "Steps" input control
    // should be updated as well
    const isCustom = newConfig.customPalette?.category === 'Custom';
    const customStepsChanged = isCustom
      ? newConfig.customPalette.colors.length !== visConfig[prop].colors.length
      : false;

    if (typeof newConfig.showDropdown !== 'number' && !customStepsChanged) return;

    this.updateLayerConfig({
      colorUI: {
        ...colorUI,
        [prop]: {
          ...colorUI[prop],
          colorRangeConfig: {
            ...colorUI[prop].colorRangeConfig,
            steps: customStepsChanged
              ? colorUI[prop].customPalette.colors.length
              : visConfig[prop].colors.length,
            reversed: Boolean(visConfig[prop].reversed)
          }
        }
      }
    });
  }

  updateColorRangeByColorUI(newConfig, previous, prop) {
    // only update colorRange if changes in UI is made to 'reversed', 'steps' or steps
    const shouldUpdate =
      newConfig.colorRangeConfig &&
      ['reversed', 'steps', 'colorBlindSafe', 'type'].some(
        key =>
          { throw new Error("STUB"); }
      );
    if (!shouldUpdate) return;

    const {colorUI, visConfig} = this.config;

    // for custom palette, one can only 'reverse' the colors in custom palette.
    // changing 'steps', 'colorBindSafe', 'type' should fall back to predefined palette.
    const isCustomColorReversed =
      visConfig.colorRange.category === 'Custom' &&
      newConfig.colorRangeConfig &&
      Object.prototype.hasOwnProperty.call(newConfig.colorRangeConfig, 'reversed');

    const update = isCustomColorReversed
      ? updateCustomColorRangeByColorUI(visConfig[prop], colorUI[prop].colorRangeConfig)
      : updateColorRangeByMatchingPalette(visConfig[prop], colorUI[prop].colorRangeConfig);

    if (update) {
      this.updateLayerVisConfig({[prop]: update});
    }
  }
  hasColumnValue(column?: LayerColumn) {
    return Boolean(column && column.value && column.fieldIdx > -1);
  }
  hasRequiredColumn(column?: LayerColumn) {
    return Boolean(column && (column.optional || this.hasColumnValue(column)));
  }
  /**
   * Check whether layer has all columns
   * @returns yes or no
   */
  hasAllColumns(): boolean {
    const {columns, columnMode} = this.config;
    // if layer has different column mode, check if have all required columns of current column Mode
    if (columnMode) {
      const currentColumnModes = (this.supportedColumnModes || []).find(
        colMode => { throw new Error("STUB"); }
      );
      return Boolean(
        currentColumnModes !== undefined &&
          currentColumnModes.requiredColumns?.every(colKey => { throw new Error("STUB"); })
      );
    }
    return Boolean(
      columns &&
        Object.values(columns).every((column?: LayerColumn) => { throw new Error("STUB"); })
    );
  }

  /**
   * Check whether layer has data
   *
   * @param {Array | Object} layerData
   * @returns {boolean} yes or no
   */
  hasLayerData(layerData: {data: unknown[] | arrow.Table}) {
      throw new Error("STUB");
  }

  isValidToSave(): boolean {
    return Boolean(this.type && this.hasAllColumns());
  }

  shouldRenderLayer(data): boolean {
      throw new Error("STUB");
  }

  getColorScale(
    colorScale: string,
    colorDomain: VisualChannelDomain,
    colorRange: ColorRange
  ): GetVisChannelScaleReturnType {
    if (colorScale === SCALE_TYPES.customOrdinal) {
      return getCategoricalColorScale(colorDomain, colorRange);
    }

    if (hasColorMap(colorRange) && colorScale === SCALE_TYPES.custom) {
      const cMap = new Map();
      colorRange.colorMap?.forEach(([k, v]) => {
          throw new Error("STUB");
      });

      const scaleType = colorScale === SCALE_TYPES.custom ? colorScale : SCALE_TYPES.ordinal;

      const scale = getScaleFunction(scaleType, cMap.values(), cMap.keys(), false);
      scale.unknown(cMap.get(UNKNOWN_COLOR_KEY) || NO_VALUE_COLOR);

      return scale as GetVisChannelScaleReturnType;
    }
    return this.getVisChannelScale(colorScale, colorDomain, colorRange.colors.map(hexToRgb));
  }

  accessVSFieldValue(_field, _indexKey) {
    return defaultGetFieldValue;
  }
  /**
   * Mapping from visual channels to deck.gl accesors
   * @param param Parameters
   * @param param.dataAccessor Access kepler.gl layer data from deck.gl layer
   * @param param.dataContainer DataContainer to use use with dataAccessor
   * @return {Object} attributeAccessors - deck.gl layer attribute accessors
   */
  getAttributeAccessors({
    dataAccessor = defaultDataAccessor,
    dataContainer,
    indexKey
  }: {
    dataAccessor?: typeof defaultDataAccessor;
    dataContainer: DataContainerInterface;
    indexKey?: number | null;
  }) {
    const attributeAccessors: {[key: string]: any} = {};

    Object.keys(this.visualChannels).forEach(channel => {
        throw new Error("STUB");
    });

    return attributeAccessors;
  }

  getVisChannelScale(
    scale: string,
    domain: VisualChannelDomain | DomainQuantiles,
    range: any,
    fixed?: boolean
  ): GetVisChannelScaleReturnType {
    // if quantile is provided per zoom
    if (isDomainQuantile(domain) && scale === SCALE_TYPES.quantile) {
      const zSteps = domain.z;

      const getScale = function getScaleByZoom(z) {
          throw new Error("STUB");
      };

      getScale.byZoom = true;
      return getScale;
    } else if (isDomainStops(domain)) {
      // color is based on zoom
      const zSteps = domain.z;
      // get scale function by z
      // {
      //  z: [z, z, z],
      //  stops: [[min, max], [min, max]],
      //  interpolation: 'interpolate'
      // }

      const getScale = function getScaleByZoom(z) {
          throw new Error("STUB");
      };

      getScale.byZoom = true;
      return getScale;
    }

    return SCALE_FUNC[fixed ? 'linear' : scale]()
      .domain(domain)
      .range(fixed ? domain : range);
  }

  /**
   * Get longitude and latitude bounds of the data.
   */
  getPointsBounds(
    dataContainer: DataContainerInterface,
    getPosition: (x: any, dc: DataContainerInterface) => number[] = identity
  ): number[] | null {
    // no need to loop through the entire dataset
    // get a sample of data to calculate bounds
    const sampleData =
      dataContainer.numRows() > MAX_SAMPLE_SIZE
        ? getSampleContainerData(dataContainer, MAX_SAMPLE_SIZE)
        : dataContainer;

    const points = getPosition ? sampleData.mapIndex(getPosition) : [];

    const latBounds = getLatLngBounds(points, 1, [-90, 90]);
    const lngBounds = getLatLngBounds(points, 0, [-180, 180]);

    if (!latBounds || !lngBounds) {
      return null;
    }

    return [lngBounds[0], latBounds[0], lngBounds[1], latBounds[1]];
  }

  getChangedTriggers(dataUpdateTriggers) {
    const triggerChanged = diffUpdateTriggers(dataUpdateTriggers, this._oldDataUpdateTriggers);
    this._oldDataUpdateTriggers = dataUpdateTriggers;

    return triggerChanged;
  }

  getEncodedChannelValue(
    scale: (value) => any,
    data: any[],
    field: VisualChannelField,
    nullValue = NO_VALUE_COLOR,
    getValue = defaultGetFieldValue
  ) {
    const value = getValue(field, data);

    if (!notNullorUndefined(value)) {
      return nullValue;
    }

    let attributeValue;
    if (Array.isArray(value)) {
      attributeValue = value.map(scale);
    } else {
      attributeValue = scale(value);
    }

    if (!notNullorUndefined(attributeValue)) {
      attributeValue = nullValue;
    }

    return attributeValue;
  }

  updateMeta(meta: Layer['meta']) {
    this.meta = {...this.meta, ...meta};
  }

  getDataUpdateTriggers({filteredIndex, id, dataContainer}: KeplerTable): any {
    const {columns} = this.config;

    return {
      getData: {datasetId: id, dataContainer, columns, filteredIndex},
      getMeta: {datasetId: id, dataContainer, columns},
      ...(this.config.textLabel || []).reduce(
        (accu, tl, i) => { throw new Error("STUB"); },
        {}
      )
    };
  }

  updateData(datasets: Datasets, oldLayerData: any) {
    if (!this.config.dataId) {
      return {};
    }
    const layerDataset = datasets[this.config.dataId];
    const {dataContainer} = layerDataset;

    const getPosition = this.getPositionAccessor(dataContainer, layerDataset);
    const dataUpdateTriggers = this.getDataUpdateTriggers(layerDataset);
    const triggerChanged = this.getChangedTriggers(dataUpdateTriggers);

    if (triggerChanged && (triggerChanged.getMeta || triggerChanged.getData)) {
      this.updateLayerMeta(layerDataset, getPosition);

      // reset filteredItemCount
      this.filteredItemCount = {};
    }

    let data = [];

    if (!(triggerChanged && triggerChanged.getData) && oldLayerData && oldLayerData.data) {
      // same data
      data = oldLayerData.data;
    } else {
      data = this.calculateDataAttribute(layerDataset, getPosition);
    }

    return {data, triggerChanged};
  }

  /**
   * helper function to update one layer domain when state.data changed
   * if state.data change is due ot update filter, newFiler will be passed
   * called by updateAllLayerDomainData
   * @param datasets
   * @param newFilter
   * @returns layer
   */
  updateLayerDomain(datasets: Datasets, newFilter?: Filter): Layer {
    const table = this.getDataset(datasets);
    if (!table) {
      return this;
    }
    Object.values(this.visualChannels).forEach(channel => {
        throw new Error("STUB");
    });

    return this;
  }

  getDataset(datasets) {
    return this.config.dataId ? datasets[this.config.dataId] : null;
  }

  /**
   * Validate visual channel field and scales based on supported field & scale type
   * @param channel
   */
  validateVisualChannel(channel: string) {
    this.validateFieldType(channel);
    this.validateScale(channel);
  }

  /**
   * Validate field type based on channelScaleType
   */
  validateFieldType(channel: string) {
    const visualChannel = this.visualChannels[channel];
    const {field, channelScaleType, supportedFieldTypes} = visualChannel;

    if (this.config[field]) {
      // if field is selected, check if field type is supported
      const channelSupportedFieldTypes =
        supportedFieldTypes || CHANNEL_SCALE_SUPPORTED_FIELDS[channelScaleType];

      if (!channelSupportedFieldTypes.includes(this.config[field].type)) {
        // field type is not supported, set it back to null
        // set scale back to default
        this.updateLayerConfig({[field]: null});
      }
    }
  }

  /**
   * Validate scale type based on aggregation
   */
  validateScale(channel) {
    const visualChannel = this.visualChannels[channel];
    const {scale} = visualChannel;
    if (!scale) {
      // visualChannel doesn't have scale
      return;
    }
    const scaleOptions = this.getScaleOptions(channel);
    // check if current selected scale is
    // supported, if not, change to default
    if (!scaleOptions.includes(this.config[scale])) {
      this.updateLayerConfig({[scale]: scaleOptions[0]});
    }
  }

  /**
   * Get scale options based on current field
   * @param {string} channel
   * @returns {string[]}
   */
  getScaleOptions(channel: string): string[] {
    const visualChannel = this.visualChannels[channel];
    const {field, scale, channelScaleType} = visualChannel;

    return this.config[field]
      ? FIELD_OPTS[this.config[field].type].scale[channelScaleType]
      : [this.getDefaultLayerConfig({dataId: ''})[scale]];
  }

  updateLayerVisualChannel(dataset: KeplerTable, channel: string) {
    const visualChannel = this.visualChannels[channel];
    this.validateVisualChannel(channel);
    // calculate layer channel domain
    const updatedDomain = this.calculateLayerDomain(dataset, visualChannel);
    this.updateLayerConfig({[visualChannel.domain]: updatedDomain});
  }

  getVisualChannelUpdateTriggers(): UpdateTriggers {
      throw new Error("STUB");
  }

  calculateLayerDomain(dataset, visualChannel) {
    const {scale} = visualChannel;
    const scaleType = this.config[scale];

    const field = this.config[visualChannel.field];
    if (!field) {
      // if colorField or sizeField were set back to null
      return defaultDomain;
    }

    return dataset.getColumnLayerDomain(field, scaleType) || defaultDomain;
  }

  hasHoveredObject(objectInfo) {
      throw new Error("STUB");
  }

  isLayerHovered(objectInfo): boolean {
    return objectInfo?.picked && objectInfo?.layer?.props?.id === this.id;
  }

  getRadiusScaleByZoom(mapState: MapState, fixedRadius?: boolean) {
    const radiusChannel = Object.values(this.visualChannels).find(vc => { throw new Error("STUB"); });

    if (!radiusChannel) {
      return 1;
    }

    const field = radiusChannel.field;
    const fixed = fixedRadius === undefined ? this.config.visConfig.fixedRadius : fixedRadius;
    const {radius} = this.config.visConfig;

    return fixed ? 1 : (this.config[field] ? 1 : radius) * this.getZoomFactor(mapState);
  }

  shouldCalculateLayerData(props: string[]) {
    return props.some(p => { throw new Error("STUB"); });
  }

  getBrushingExtensionProps(interactionConfig, brushingTarget?) {
      throw new Error("STUB");
  }

  getDefaultDeckLayerProps({
    idx,
    gpuFilter,
    mapState,
    layerCallbacks,
    visible
  }: {
    idx: number;
    gpuFilter: GpuFilter;
    mapState: MapState;
    layerCallbacks: any;
    visible: boolean;
  }) {
      throw new Error("STUB");
  }

  getDefaultHoverLayerProps() {
      throw new Error("STUB");
  }

  renderTextLabelLayer(
    {
      getPosition,
      getFiltered,
      getPixelOffset,
      backgroundProps,
      updateTriggers,
      animationConfig,
      sharedProps
    }: {
      getPosition?: ((d: any) => number[]) | arrow.Vector;
      getFiltered?: (data: {index: number}, objectInfo: {index: number}) => number;
      getPixelOffset: (textLabel: any) => number[] | ((d: any) => number[]);
      backgroundProps?: {background: boolean; backgroundPadding?: number[]; getBackgroundColor?: any};
      updateTriggers: {
        [key: string]: any;
      };
      animationConfig?: any;
      sharedProps: any;
    },
    renderOpts
  ) {
      throw new Error("STUB");
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  calculateDataAttribute(keplerTable: KeplerTable, getPosition): any {
    // implemented in subclasses
    return [];
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  updateLayerMeta(dataset: KeplerTable, getPosition) {
    // implemented in subclasses
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getPositionAccessor(
    _dataContainer?: DataContainerInterface,
    // TODO refactor for the next major version to pass only dataset
    _dataset?: KeplerTable
  ): (...args: any[]) => any {
    // implemented in subclasses
    return () => { throw new Error("STUB"); };
  }

  getLegendVisualChannels(): {[key: string]: VisualChannel} {
      throw new Error("STUB");
  }
}

export default Layer;
