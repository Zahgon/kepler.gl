// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {DATA_TYPES as ANALYZER_DATA_TYPES} from 'type-analyzer';
import {ascending} from 'd3-array';
import Console from 'global/console';
import uniq from 'lodash/uniq';
import {DATA_TYPES} from 'type-analyzer';

import {MVTSource, TileJSON} from '@loaders.gl/mvt';
import {PMTilesSource, PMTilesMetadata} from '@loaders.gl/pmtiles';

import {
  analyzerTypeToFieldType,
  containValidTime,
  notNullorUndefined as notNullOrUndefined,
  parseUri,
  getFieldsFromData
} from '@kepler.gl/common-utils';
import {
  DatasetType,
  ALL_FIELD_TYPES,
  FILTER_TYPES,
  PMTilesType,
  RemoteTileFormat
} from '@kepler.gl/constants';

import {Feature, Field as KeplerField, KeplerLayer} from '@kepler.gl/types';
import {clamp, formatNumberByStep, getNumericStepSize, timeToUnixMilli} from '@kepler.gl/utils';

import {
  FilterProps,
  NumericFieldFilterProps,
  StringFieldFilterProps,
  default as KeplerDataset
} from '../kepler-table';

export function isTileDataset(dataset: KeplerDataset | {type: string}): boolean {
  return Boolean(dataset?.type === DatasetType.VECTOR_TILE);
}

type VectorTileField = {
  analyzerType: string;
  name: string;
  id: string;
  format: string;
  type: string;
  filterProps?: FilterProps;
};

export type VectorTileMetadata = {
  attributions?: unknown[];
  metaJson: any | null;
  bounds: number[] | null;
  center: number[] | null;
  maxZoom: number | null;
  minZoom: number | null;
  name?: string;
  description?: string;
  fields: VectorTileField[];

  // if the tileset is of pmtiles format then include info about type of pmtiles
  pmtilesType?: PMTilesType;
};

type TilesetMetadata = VectorTileMetadata;

export type TippecanoeLayerAttribute = {
  attribute?: string;
  type?: string;
  min?: number;
  max?: number;
  values: string[] | number[];
};

type TippecanoeLayer = {
  attributes?: TippecanoeLayerAttribute[];
};
type TilesetFunction = {
  getMetaUrl: (s: string) => string | null;
  parseMetadata: (d: any, options?: any) => TilesetMetadata | null;
};
// https://github.com/mapbox/tilejson-spec/tree/master/2.2.0
function isLat(num: any): boolean {
    throw new Error("STUB");
}
function isLng(num: any): boolean {
    throw new Error("STUB");
}
function isZoom(num: any): boolean {
    throw new Error("STUB");
}
function fromArrayOrString(data: string | number[]): number[] | null {
    throw new Error("STUB");
}

function parseCenter(center: string | number[]): number[] | null {
    throw new Error("STUB");
}

/**
 * bounds should be [minLng, minLat, maxLng, maxLat]
 * @param {*} bounds
 */
function parseBounds(bounds: string | number[]): number[] | null {
    throw new Error("STUB");
}

const X_PATT = /\{x\}/;
const Y_PATT = /\{y\}/;
const Z_PATT = /\{z\}/;

function isFullyQualifiedTileUrl(tileUrl: string): boolean {
    throw new Error("STUB");
}

/**
 * Normalize tile URL
 * @param  {string} tileUrl Initial tile URL, which may be either the root URL for the
 *                          tileset or a fully qualified template
 * @param  {function} validateUrl function to validate tile URL
 * @return {string|null}    Fully qualified tile URL template, or null if input does not
 *                          appear to be a valid URL
 */
export function getTileUrl(
  tileUrl: string,
  validateUrl: (s: string) => boolean = isFullyQualifiedTileUrl
): string | null {
  // Check for a valid URL. Ideally we'd have a simple method here.
  const uriParts = parseUri(tileUrl);
  if (!uriParts.protocol || !uriParts.host) {
    return null;
  }
  if (validateUrl(tileUrl)) {
    return tileUrl;
  }
  return `${tileUrl.replace(/\/$/, '')}/{z}/{x}/{y}.pbf`;
}

/**
 * Map of util functions for different tileset types, keyed by host
 */
const TILESET_FUNCTIONS: {[key: string]: TilesetFunction} = {
  'api.mapbox.com': {
    getMetaUrl: getMetaUrlMapbox,
    parseMetadata: parseMetadataTileJSON
  },
  default: {
    getMetaUrl: getMetaUrlTippecanoe,
    parseMetadata: parseMetadataTileJSON
  }
};

function getTilesetFunctions(tileUrl: string | null): TilesetFunction {
  let host = '';
  try {
    host = new URL(tileUrl || '').hostname;
  } catch (error) {
    // do nothing
  }

  return TILESET_FUNCTIONS[host] || TILESET_FUNCTIONS.default;
}

/**
 * Get the metadata URL for a given tileset
 */
export function getMetaUrl(tileUrl: string): string | null {
  return getTilesetFunctions(tileUrl).getMetaUrl(tileUrl);
}
type ParseMetadataOption = {
  tileUrl?: string | null;
};
/**
 * Parse the metadata for a given tileset
 */
export function parseVectorMetadata(
  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  metadata: PMTilesMetadata | TileJSON,
  option?: ParseMetadataOption
): TilesetMetadata | null {
  const {tileUrl = ''} = option || {};
  return getTilesetFunctions(tileUrl).parseMetadata(metadata);
}

const MAPBOX_URL_PATT = /\/\{z\}\/\{x\}\/\{y\}\.mvt/;

function getMetaUrlMapbox(tileUrl = ''): string {
    throw new Error("STUB");
}

function parseMetadataTileJSON(metadata: PMTilesMetadata | TileJSON): TilesetMetadata | null {
    throw new Error("STUB");
}

function getMetaUrlTippecanoe(tileUrl) {
    throw new Error("STUB");
}

/**
 * Special parsing for metadata returned by MVTSource and PMTilesSource.
 * @param metadata Tileset metadata parsed by a DataSouce
 * @returns Metadata in Kepler-friendly format.
 */
function parseMetadataTippecanoeFromDataSource(
  metadata: PMTilesMetadata | TileJSON | null
): TilesetMetadata | null {
    throw new Error("STUB");
}

function safeParseFloat(input: unknown): number | null {
    throw new Error("STUB");
}

function parseMetaJson(metaJson: any): {fields: VectorTileField[]} | null {
    throw new Error("STUB");
}

function getTimeAnimationDomain(mappedValue: number[]): {
  domain: number[];
  timeSteps: number[];
  mappedValue: number[];
  duration: number;
} {
    throw new Error("STUB");
}

const pmTileTypeToAttrMap: Record<string, string> = {
  float32: 'number',
  float64: 'number',
  float: 'number',
  number: 'number',
  numeric: 'number',
  string: 'string',
  utf8: 'string',
  int: 'int',
  int32: 'int',
  int64: 'int',
  int4: 'int',
  uint8: 'int',
  uint16: 'int',
  uint32: 'int',
  uint64: 'int',
  boolean: 'boolean',
  bool: 'boolean'
};

/**
 * Transform TileJSON['layers'] back to TippecanoeLayer
 */
function pmTilesLayerToTippecanoeLayer(layers: TileJSON['layers']): TippecanoeLayer[] {
    throw new Error("STUB");
}

function collectAttributes(layers: TippecanoeLayer[] = []): VectorTileField[] {
    throw new Error("STUB");
}

function getIndexKeyFromFieldName(name: string): string | null {
    throw new Error("STUB");
}

export type FieldIndexBy = {
  format: string;
  type: string;
  mappedValue: {
    [key: string]: string;
  };
};

function parseIndexedField(
  name: string,
  attrs: TippecanoeLayerAttribute[]
): {
  unidentified: TippecanoeLayerAttribute[];
  indexedField: VectorTileField;
} {
    throw new Error("STUB");
}

function compare(num1: number | undefined, num2: number | undefined, operator: string): number {
    throw new Error("STUB");
}

export function getFilterProps(
  fieldType: string,
  attribute: TippecanoeLayerAttribute
): FilterProps {
  switch (fieldType) {
    case ALL_FIELD_TYPES.real:
    case ALL_FIELD_TYPES.integer: {
      const [min, max] = getAttributeDomain(fieldType, attribute);
      const diff = max - min;
      const step = getNumericStepSize(diff) || 0.1;
      const domain = [
        formatNumberByStep(min, step, 'floor'),
        formatNumberByStep(max, step, 'ceil')
      ];
      const filterProps: NumericFieldFilterProps = {
        domain,
        value: domain as [number, number],
        type: FILTER_TYPES.range,
        typeOptions: [FILTER_TYPES.range],
        gpu: true,
        step
      };
      return filterProps;
    }

    case ALL_FIELD_TYPES.boolean: {
      // Represent boolean as numeric range [0,1] to enable GPU filtering for vector tiles
      const domain: [number, number] = [0, 1];
      const filterProps: NumericFieldFilterProps = {
        domain,
        value: domain,
        type: FILTER_TYPES.range,
        typeOptions: [FILTER_TYPES.range],
        gpu: true,
        step: 1
      };
      return filterProps;
    }

    default: {
      // Assume string for all other fields
      const filterProps: StringFieldFilterProps = {
        domain: attribute.values as string[],
        value: attribute.values as string[],
        type: FILTER_TYPES.multiSelect,
        gpu: false
      };
      return filterProps;
    }
  }
}

function attributeToField(attribute: TippecanoeLayerAttribute = {values: []}): VectorTileField {
    throw new Error("STUB");
}

function getAttributeDomain(type: string | null, attribute: TippecanoeLayerAttribute): number[] {
  switch (type) {
    case ALL_FIELD_TYPES.real:
    case ALL_FIELD_TYPES.integer:
      return [
        Number.isFinite(attribute.min) ? (attribute.min as number) : NaN,
        Number.isFinite(attribute.max) ? (attribute.max as number) : NaN
      ];

    case ALL_FIELD_TYPES.boolean:
      return [0, 1];
    default:
      return [0, 1];
  }
}

/**
 * @param field This function mutates the field parameter
 */
function mergeAttributeDomain(field: KeplerField, attribute: TippecanoeLayerAttribute): void {
    throw new Error("STUB");
}

// possible types https://github.com/mapbox/tippecanoe#modifying-feature-attributes
const attrTypeMap = {
  number: {
    type: ALL_FIELD_TYPES.real,
    analyzerType: DATA_TYPES.FLOAT
  },
  numeric: {
    type: ALL_FIELD_TYPES.real,
    analyzerType: DATA_TYPES.FLOAT
  },
  string: {
    type: ALL_FIELD_TYPES.string,
    analyzerType: DATA_TYPES.STRING
  },
  vachar: {
    type: ALL_FIELD_TYPES.string,
    analyzerType: DATA_TYPES.STRING
  },
  float: {
    type: ALL_FIELD_TYPES.real,
    analyzerType: DATA_TYPES.FLOAT
  },
  int: {
    type: ALL_FIELD_TYPES.integer,
    analyzerType: DATA_TYPES.INT
  },
  int4: {
    type: ALL_FIELD_TYPES.integer,
    analyzerType: DATA_TYPES.INT
  },
  boolean: {
    type: ALL_FIELD_TYPES.boolean,
    analyzerType: DATA_TYPES.BOOLEAN
  },
  bool: {
    type: ALL_FIELD_TYPES.boolean,
    analyzerType: DATA_TYPES.BOOLEAN
  }
};

function attributeTypeToFieldType(aType?: string): {type: string; analyzerType: string} {
    throw new Error("STUB");
}

/**
 * Returns true if a dataset can be used as source data for a layer.
 * @param dataset A dataset.
 * @param layer A layer.
 * @returns Returns true if a dataset can be used as source data for a layer.
 */
export function matchDatasetType(dataset: KeplerDataset, layer: KeplerLayer): boolean {
  // allow selection if type is not assigned yet
  if (!layer.type) {
    return true;
  }
  // allow selection if is current selected dataset
  if (layer.config.dataId === dataset.id) {
    return true;
  }
  // allow selection if layer doesn't have supportedDatasetTypes
  if (!layer.supportedDatasetTypes) {
    return true;
  }

  return (
    Array.isArray(layer.supportedDatasetTypes) &&
    layer.supportedDatasetTypes.includes(dataset.type || '')
  );
}

type GetFieldsFromTileProps = {
  remoteTileFormat: RemoteTileFormat;
  tilesetUrl: string | null;
  metadataUrl: string | null;
  metadata: VectorTileMetadata | null;
};

/**
 * Extracts fields from a tile and updates the metadata object with found fields.
 * Note: this function is for tilesets that don't include fields in metadata (most likely saved with older spec.).
 * @param params.remoteTileFormat The format of the remote tile (MVT or PMTiles).
 * @param params.tilesetUrl The URL of the tileset.
 * @param params.metadataUrl The URL of the metadata.
 * @param params.metadata The metadata object containing fields and tile properties.
 */
export const getFieldsFromTile = async ({
  remoteTileFormat,
  tilesetUrl,
  metadataUrl,
  metadata
}: GetFieldsFromTileProps) => {
  try {
    if (
      tilesetUrl &&
      metadataUrl &&
      metadata &&
      metadata.fields?.length === 0 &&
      metadata.minZoom &&
      metadata.bounds?.length === 4 &&
      (!metadata.pmtilesType || metadata.pmtilesType === PMTilesType.MVT)
    ) {
      const lon = (metadata.bounds[0] + metadata.bounds[2]) / 2;
      const lat = (metadata.bounds[1] + metadata.bounds[3]) / 2;
      const tileIndices = lonLatToTileIndex(lon, lat, metadata.minZoom);

      const tileSource =
        remoteTileFormat === RemoteTileFormat.MVT
          ? MVTSource.createDataSource(decodeURIComponent(tilesetUrl), {
              mvt: {
                metadataUrl: decodeURIComponent(metadataUrl)
              }
            })
          : PMTilesSource.createDataSource(tilesetUrl, {});
      const tile = await tileSource.getTileData({index: tileIndices} as any);
      const updatedFields = tileToFields(tile).map(f => {
          throw new Error("STUB");
      });

      metadata.fields = updatedFields;
    }
  } catch (err) {
    // field extraction from tile is best-effort
  }
};

/**
 * Converts tile features into Kepler fields.
 * @param tile The tile object containing features.
 * @returns An array of Kepler fields derived from the tile's features.
 */
const tileToFields = (tile: {features: Feature[]}): KeplerField[] => {
  if (tile?.features?.length > 0) {
    const header = Object.keys(tile.features[0].properties);
    const output = tile.features.map(f => {
        throw new Error("STUB");
    });

    const fields = getFieldsFromData(output, header);
    // extra transformation of strings to numbers for tiles isn't implemented, so use string, not computed types
    return fields.map(f => {
        throw new Error("STUB");
    });
  }
  return [];
};

/**
 * Converts longitude, latitude, and zoom level into vector tile indices (x, y, z).
 * @param lon Longitude in degrees, ranging from -180 to 180.
 * @param lat Latitude in degrees, ranging from -90 to 90.
 * @param zoom Zoom level (integer), where higher values provide more detail.
 * @returns Tile indices with x and y coordinates and zoom level z.
 */
function lonLatToTileIndex(lon: number, lat: number, zoom: number) {
  if (lat < -85.0511 || lat > 85.0511) {
    throw new Error('Latitude out of range. Must be between -85.0511 and 85.0511.');
  }
  if (zoom < 0) {
    throw new Error('Zoom level must be a non-negative integer.');
  }

  // 2^zoom (number of tiles per axis at given zoom level)
  const scale = 1 << zoom;
  // Convert longitude to tile X
  const x = Math.floor(((lon + 180) / 360) * scale);
  // Convert latitude to tile Y
  const latRad = (lat * Math.PI) / 180;
  const y = Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * scale
  );

  return {x, y, z: zoom};
}
