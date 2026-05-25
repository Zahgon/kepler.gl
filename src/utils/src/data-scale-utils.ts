// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {bisectLeft, quantileSorted as d3Quantile, extent} from 'd3-array';
import uniq from 'lodash/uniq';
import moment from 'moment';

import {notNullorUndefined, toArray} from '@kepler.gl/common-utils';
import {ALL_FIELD_TYPES, SCALE_FUNC, SCALE_TYPES, NO_VALUE_COLOR} from '@kepler.gl/constants';
// import {FilterProps, KeplerTable} from '@kepler.gl/layers';
import {
  AggregatedBin,
  ColorMap,
  ColorRange,
  HexColor,
  KeplerLayer as Layer,
  MapState,
  VisualChannel,
  VisualChannelDomain,
  RGBColor,
  RGBAColor,
  ColorUI,
  Field
} from '@kepler.gl/types';

import {isRgbColor, rgbToHex, hexToRgb} from './color-utils';
import {DataContainerInterface} from './data-container-interface';
import {formatNumber, isNumber, reverseFormatNumber, unique} from './data-utils';
import {getTimeWidgetHintFormatter} from './filter-utils';
import {isPlainObject} from './utils';

export type ColorBreak = {
  data: HexColor;
  label: string;
  range: number[];
  inputs: number[];
};
export type ColorBreakOrdinal = {
  data: HexColor;
  label: string | number | string[] | number[] | null;
};

export type D3ScaleFunction = Record<string, any> & ((x: any) => any);

// TODO isolate types - depends on @kepler.gl/layers
type FilterProps = any;
type KeplerTable = any;

export type LabelFormat = (n: number, type?: string) => string;
type dataValueAccessor = <T>(param: T) => T;
type dataContainerValueAccessor = (d: {index: number}, dc: DataContainerInterface) => any;
type sort = (a: any, b: any) => any;
/**
 * return quantile domain for an array of data
 */
export function getQuantileDomain(
  data: any[],
  valueAccessor?: dataValueAccessor,
  sortFunc?: sort
): number[] {
  const values = typeof valueAccessor === 'function' ? data.map(valueAccessor) : data;

  return values.filter(notNullorUndefined).sort(sortFunc);
}

/**
 * return ordinal domain for a data container
 */
export function getOrdinalDomain(
  dataContainer: DataContainerInterface,
  valueAccessor: dataContainerValueAccessor
): string[] {
  const values = dataContainer.mapIndex(valueAccessor);

  return unique(values).filter(notNullorUndefined).sort();
}

/**
 * return linear domain for an array of data
 */
export function getLinearDomain(
  data: number[],
  valueAccessor?: dataValueAccessor
): [number, number] {
  const range = typeof valueAccessor === 'function' ? extent(data, valueAccessor) : extent(data);
  return range.map((d: undefined | number, i: number) => { throw new Error("STUB"); }) as [
    number,
    number
  ];
}

/**
 * return linear domain for an array of data. A log scale domain cannot contain 0
 */
export function getLogDomain(data: any[], valueAccessor: dataValueAccessor): [number, number] {
  const [d0, d1] = getLinearDomain(data, valueAccessor);
  return [d0 === 0 ? 1e-5 : d0, d1];
}

export type DomainStops = {
  stops: number[];
  z: number[];
};

/**
 * whether field domain is stops
 */
export function isDomainStops(domain: unknown): domain is DomainStops {
  return isPlainObject(domain) && Array.isArray(domain.stops) && Array.isArray(domain.z);
}

export type DomainQuantiles = {
  quantiles: number[];
  z: number[];
};

/**
 * whether field domain is quantiles
 */
export function isDomainQuantile(domain: any): domain is DomainQuantiles {
  return isPlainObject(domain) && Array.isArray(domain.quantiles) && Array.isArray(domain.z);
}

/**
 * get the domain at zoom
 */
export function getThresholdsFromQuantiles(
  quantiles: number[],
  buckets: number
): (number | undefined)[] {
  const thresholds = [];
  if (!Number.isFinite(buckets) || buckets < 1) {
    return [quantiles[0], quantiles[quantiles.length - 1]];
  }
  for (let i = 1; i < buckets; i++) {
    // position in sorted array
    const position = i / buckets;
    // @ts-ignore
    thresholds.push(d3Quantile(quantiles, position));
  }

  return thresholds;
}

/**
 * get the domain at zoom
 */
export function getDomainStepsbyZoom(domain: any[], steps: number[], z: number): any {
  const i = bisectLeft(steps, z);

  if (steps[i] === z) {
    // If z is an integer value exactly matching a step, return the corresponding domain
    return domain[i];
  }
  // Otherwise, return the next coarsest domain
  return domain[Math.max(i - 1, 0)];
}

/**
 * Get d3 scale function
 */
export function getScaleFunction(
  scale: string,
  range: any[] | IterableIterator<any>,
  domain: (number | undefined)[] | string[] | IterableIterator<any>,
  fixed?: boolean
): D3ScaleFunction {
  const scaleFunction = SCALE_FUNC[fixed ? 'linear' : scale]()
    .domain(domain)
    .range(fixed ? domain : range);
  scaleFunction.scaleType = fixed ? 'linear' : scale;
  return scaleFunction;
}

/**
 * Get threshold scale color labels
 */
function getThresholdLabels(
  scale: D3ScaleFunction,
  labelFormat: LabelFormat
): Omit<ColorBreak, 'data'>[] {
  const genLength = scale.range().length;
  return scale.range().map((d, i) => {
      throw new Error("STUB");
  });
}

/**
 * Get linear / quant scale color labels
 */
function getScaleLabels(
  scale: D3ScaleFunction,
  labelFormat: LabelFormat
): Omit<ColorBreak, 'data'>[] {
  return scale.range().map(d => {
      throw new Error("STUB");
  });
}

const customScaleLabelFormat = n => { throw new Error("STUB"); };
/**
 * Get linear / quant scale color breaks
 */
export function getQuantLegends(scale: D3ScaleFunction, labelFormat: LabelFormat): ColorBreak[] {
  if (typeof scale.invertExtent !== 'function') {
    return [];
  }
  const thresholdLabelFormat = (n, type) =>
    { throw new Error("STUB"); };
  const labels =
    scale.scaleType === 'threshold'
      ? getThresholdLabels(scale, thresholdLabelFormat)
      : scale.scaleType === 'custom'
      ? getThresholdLabels(scale, customScaleLabelFormat)
      : getScaleLabels(scale, labelFormat);

  const data = scale.range();

  return labels.map((label, index) => { throw new Error("STUB"); });
}

/**
 * Get ordinal color scale legends
 */
export function getOrdinalLegends(scale: D3ScaleFunction): ColorBreakOrdinal[] {
  const domain = scale.domain();
  const labels = scale.domain();
  const data = domain.map(scale);

  return data.map((datum, index) => { throw new Error("STUB"); });
}

const defaultFormat = d => { throw new Error("STUB"); };

const getTimeLabelFormat = domain => {
  const formatter = getTimeWidgetHintFormatter(domain);
  return val => { throw new Error("STUB"); };
};

export function getQuantLabelFormat(domain, fieldType) {
  // quant scale can only be assigned to linear Fields: real, timestamp, integer
  return fieldType === ALL_FIELD_TYPES.timestamp
    ? getTimeLabelFormat(domain)
    : !fieldType
    ? defaultFormat
    : n => { throw new Error("STUB"); };
}

/**
 * Get legends for scale
 */
export function getLegendOfScale({
  scale,
  scaleType,
  labelFormat,
  fieldType
}: {
  scale?: D3ScaleFunction | null;
  scaleType: string;
  labelFormat?: LabelFormat;
  fieldType: string | null | undefined;
}): ColorBreak[] | ColorBreakOrdinal[] {
  if (!scale || scale.byZoom) {
    return [];
  }
  if (
    scaleType === SCALE_TYPES.ordinal ||
    scaleType === SCALE_TYPES.customOrdinal ||
    fieldType === ALL_FIELD_TYPES.string
  ) {
    return getOrdinalLegends(scale);
  }

  const formatLabel = labelFormat || getQuantLabelFormat(scale.domain(), fieldType);

  return getQuantLegends(scale, formatLabel);
}

/**
 * Get color scale function
 */
export function getLayerColorScale({
  range,
  domain,
  scaleType,
  layer
}: {
  range: ColorRange | null | undefined;
  domain: VisualChannelDomain;
  scaleType: string;
  layer: Layer;
  isFixed?: boolean;
}): D3ScaleFunction | null {
  if (range && domain && scaleType) {
    return layer.getColorScale(scaleType, domain, range);
  }
  return null;
}

/**
 * Convert colorRange.colorMap into color breaks UI input
 */
export function initializeLayerColorMap(layer: Layer, visualChannel: VisualChannel): ColorMap {
  const domain = layer.config[visualChannel.domain];
  const range = layer.config.visConfig[visualChannel.range];
  const scaleType = layer.config[visualChannel.scale];
  const field = layer.config[visualChannel.field];

  const scale = getLayerColorScale({
    range,
    domain,
    scaleType,
    layer
  });

  const colorBreaks = getLegendOfScale({
    scale: scale?.byZoom ? scale(0) : scale,
    scaleType,
    fieldType: field.type
  });
  return colorBreaksToColorMap(colorBreaks);
}

/**
 * Get visual chanel scale function if it's based on zoom
 */
export function getVisualChannelScaleByZoom({
  scale,
  layer,
  mapState
}: {
  scale: D3ScaleFunction | null;
  layer: Layer;
  mapState?: MapState;
}): D3ScaleFunction | null {
    throw new Error("STUB");
}

/**
 * Get categorical colorMap from colors and domain (unique values)
 */
export function getCategoricalColorMap(
  colors: string[],
  domain: (string | number | string[] | number[] | null)[]
): any {
  const uniqueValues = unique(domain).sort();
  const colorMap = colors.map(color => { throw new Error("STUB"); });

  if (colors.length === 0 || uniqueValues.length === 0) {
    return colorMap;
  }

  const lastIndex = colors.length - 1;
  const assignCount = Math.min(lastIndex, uniqueValues.length);

  // Assign first values one-to-one up to the penultimate color (if any)
  for (let i = 0; i < assignCount; i++) {
    // @ts-ignore tuple
    colorMap[i][0] = uniqueValues[i];
  }

  if (uniqueValues.length > colors.length) {
    // Aggregate the rest (including the value that would have gone to last color)
    // Build aggregated array incrementally to match legacy behavior
    const aggregatedValues: any[] = [];
    for (let i = lastIndex; i < uniqueValues.length; i++) {
      const value = uniqueValues[i];
      if (Array.isArray(value)) {
        // Spread array elements to match legacy flattening behavior
        aggregatedValues.push(...(value as any[]));
      } else {
        aggregatedValues.push(value);
      }
    }
    // @ts-ignore tuple
    colorMap[lastIndex][0] = aggregatedValues;
  } else if (uniqueValues.length === colors.length) {
    // Exactly one per color
    // @ts-ignore tuple
    colorMap[lastIndex][0] = uniqueValues[lastIndex];
  }

  // @ts-ignore tuple
  return colorMap;
}

/**
 * Get categorical colorBreaks from colorMap
 */
export function colorMapToCategoricalColorBreaks(
  colorMap?: ColorMap | null
): ColorBreakOrdinal[] | null {
    throw new Error("STUB");
}

/**
 * create categorical colorMap from colorBreaks
 */
export function colorBreaksToCategoricalColorMap(colorBreaks: ColorBreakOrdinal[]): ColorMap {
    throw new Error("STUB");
}

/**
 * Convert color breaks UI input into colorRange.colorMap
 */
export function colorBreaksToColorMap(colorBreaks: ColorBreak[] | ColorBreakOrdinal[]): ColorMap {
  const colorMap = colorBreaks.map((colorBreak, i) => {
      throw new Error("STUB");
  });

  // @ts-ignore tuple
  return colorMap;
}

/**
 * Convert colorRange.colorMap into color breaks UI input
 */
export function colorMapToColorBreaks(colorMap?: ColorMap | null): ColorBreak[] | null {
    throw new Error("STUB");
}

/**
 * Whether color breaks is for numeric field
 */
export function isNumericColorBreaks(colorBreaks: unknown): colorBreaks is ColorBreak[] {
  return Boolean(Array.isArray(colorBreaks) && colorBreaks.length && colorBreaks[0].inputs);
}

// return domainMin, domainMax, histogramMean
export function getHistogramDomain({
  aggregatedBins,
  columnStats,
  dataset,
  fieldValueAccessor
}: {
  aggregatedBins?: Record<number, AggregatedBin>;
  columnStats?: FilterProps['columnStats'];
  dataset?: KeplerTable;
  fieldValueAccessor: (idx: unknown) => number;
}) {
    throw new Error("STUB");
}

export function resetCategoricalColorMapByIndex(colorMap: ColorMap, index: number): any {
    throw new Error("STUB");
}

/**
 * select rest categorical values for a colorMap by its index
 */
export function selectRestCategoricalColorMapByIndex(
  colorMap: ColorMap | null,
  index: number,
  uniqueValues?: number[] | string[]
): ColorMap | undefined | null {
    throw new Error("STUB");
}

/**
 * remove a categorical value from a colorMap by its index
 */
export function removeCategoricalValueFromColorMap(
  colorMap: ColorMap | null | undefined,
  item: number | string,
  index: number
): ColorMap | null | undefined {
    throw new Error("STUB");
}

/**
 * add categorical values (from multisel dropdown) to a colorMap by its index
 */
export function addCategoricalValuesToColorMap(
  colorMap: ColorMap,
  items: (string | number)[],
  index: number
): ColorMap {
    throw new Error("STUB");
}

/**
 * get a color scale func for categorical (custom ordinal) scale
 */
export function getCategoricalColorScale(
  colorDomain: number[] | string[],
  colorRange: ColorRange,
  useRgb = true
): (categoryValue: string | number) => RGBColor | RGBAColor {
  const cMap = colorRange.colorMap
    ? colorRange.colorMap
    : getCategoricalColorMap(colorRange.colors, colorDomain);

  const range: number[][] = [];
  const domain: string[] = [];
  cMap.forEach(cm => {
      throw new Error("STUB");
  });

  const scale = getScaleFunction(SCALE_TYPES.customOrdinal, range, domain, false);
  scale.unknown(NO_VALUE_COLOR);
  return scale as any;
}

/**
 * initialize customPalette by custom scale or customOrdinal scale
 */
export function initCustomPaletteByCustomScale({
  scale,
  field,
  ordinalDomain,
  range,
  colorBreaks
}: {
  scale: string;
  field?: Field;
  ordinalDomain?: number[] | string[];
  range: ColorRange;
  colorBreaks: ColorBreakOrdinal[] | null;
}): ColorUI['customPalette'] {
    throw new Error("STUB");
}
