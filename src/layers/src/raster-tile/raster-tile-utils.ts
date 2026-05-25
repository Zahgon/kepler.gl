// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

/**
 * Utility functions and constants for processing STAC metadata and other raster tile data
 */

import type {TypedArray} from '@loaders.gl/loader-utils';
import {isArray} from '@math.gl/core';

import {StacTypes} from '@kepler.gl/types';
import {hexToRgb} from '@kepler.gl/utils';

import {PRESET_OPTIONS, ZOOM_RANGES} from './config';
import {
  DataSourceParams,
  PresetData,
  CompleteSTACObject,
  CompleteSTACAssetLinks,
  AssetIds,
  BandIndexes,
  RenderBandIndexes,
  Tile2DHeader,
  AssetRequestInfo,
  PresetOption,
  BandCombination,
  CategoricalColormapOptions
} from './types';

type Item = StacTypes.STACItem;
type Collection = StacTypes.STACCollection;
type EOBand = StacTypes.Band;
type CoreBand = StacTypes.CoreBand;
type DataTypeOfTheBand = StacTypes.DataTypeOfTheBand;
type CommonNameOfTheBand = StacTypes.CommonNameOfTheBand;

export const CATEGORICAL_TEXTURE_WIDTH = 256;

export function isColormapAllowed(bandCombination: BandCombination): boolean {
    throw new Error("STUB");
}

export function isRescalingAllowed(bandCombination: BandCombination): boolean {
    throw new Error("STUB");
}

export function isFilterAllowed(bandCombination: BandCombination): boolean {
    throw new Error("STUB");
}

/**
 * Max value for data type
 *
 * Values of null might be calculated in runtime
 */
export const dtypeMaxValue: Record<DataTypeOfTheBand, number | null> = {
  uint8: Math.pow(2, 8) - 1,
  uint16: Math.pow(2, 16) - 1,
  uint32: Math.pow(2, 32) - 1,
  uint64: null,
  int8: Math.pow(2, 7) - 1,
  int16: Math.pow(2, 15) - 1,
  int32: Math.pow(2, 31) - 1,
  int64: null,
  float16: null,
  float32: null,
  float64: null,
  cint16: null,
  cint32: null,
  cfloat32: null,
  cfloat64: null,
  other: null
};

/**
 * Is this a STAC Collection that supports custom searching
 * TODO: currently this is a custom hack to support Sentinel. It will need to be generalized before being accessible
 * @param stac  STAC object
 * @return If True, supports searching
 */
export function isSearchableStac(stac: CompleteSTACObject): boolean {
    throw new Error("STUB");
}

function getZoomRange(stac: CompleteSTACObject): [number, number] {
    throw new Error("STUB");
}

/**
 * Infer data type from STAC item
 * This uses the `raster` extension, which is not yet very common
 * @param stac stac object
 * @return Data type of the band
 */
export function getDataType(
  usableAssets: CompleteSTACAssetLinks,
  typesToCheck?: string[]
): DataTypeOfTheBand | null {
  const dataTypes = new Set<DataTypeOfTheBand>();
  for (const assetName in usableAssets) {
    const asset = usableAssets[assetName];
    if (!asset) {
      continue;
    }
    if (typesToCheck && !typesToCheck.includes(assetName)) {
      continue;
    }

    // Legacy: raster:bands
    asset['raster:bands']?.forEach(band => { throw new Error("STUB"); });

    // Fallback: STAC 1.1.0+ core bands (only if no raster:bands on this asset)
    if (!asset['raster:bands']?.length) {
      const coreBands: CoreBand[] = asset.bands || [];
      coreBands.forEach(band => { throw new Error("STUB"); });
    }
  }

  // TODO: support multiple data types across assets
  if (dataTypes.size !== 1) {
    return null;
  }

  return Array.from(dataTypes)[0];
}

/**
 * Get min and max values of the band from the band's data type values range
 * @param stac - stac metadata object
 * @param dtype - data type of the raster band
 * @returns min and max values for the band
 */
function getPixelRange(
  stac: CompleteSTACObject,
  dtype: DataTypeOfTheBand | null,
  [minRasterStatsValue, maxRasterStatsValue]: [number | undefined, number | undefined]
): [number, number] | null {
    throw new Error("STUB");
}

/**
 * Find min and max values throughout a raster band image
 * @param imageData raster band image data
 * @returns min and max values throughout the band
 */
export function getImageMinMax(imageData: TypedArray): [number | null, number | null] {
  // We cannot calculate min/max for Image/ImageBitmap
  if (!isArray(imageData)) {
    return [null, null];
  }
  let min = Infinity;
  let max = -Infinity;
  for (const value of imageData) {
    if (!isNaN(value)) {
      min = Math.min(min, value);
      max = Math.max(max, value);
    }
  }
  return [min, max];
}

/**
 * Find asset names and band indexes for given commonNames
 * Right now in Kepler, our available methods of rendering raster data are quite simple. We only allow a user to choose among `presets`, and under the hood we select which data files to load.
 * @param usableAssets [stac description]
 * @param commonNames  an array of eo:common_name to search within bands
 * @return Band information or null if not all bands exist
 */
export function getBandIdsForCommonNames(
  stac: CompleteSTACObject,
  usableAssets: CompleteSTACAssetLinks,
  commonNames: string[],
  bandOverrides?: Record<string, string> | null
): AssetRequestInfo | null {
    throw new Error("STUB");
}

/**
 * Consolidate asset/band info into load info and render info
 * @param stac STAC object
 * @param assetIds
 * @param bandIndexes
 * @return Asset information
 */
function consolidateBandIndexes(
  stac: CompleteSTACObject,
  assetIds: AssetIds,
  bandIndexes: BandIndexes
): AssetRequestInfo {
    throw new Error("STUB");
}

/**
 * Find the Asset in the STAC object that containing an eo:band with the desired common_name or name
 * @param assets assets object. Keys should be asset name and values should be asset data
 * @param name  name or common_name in eo:bands
 * @param property 'name' or 'common_name'
 * @return name of asset containing desired band, index of band within asset
 */
export function findAssetWithName(
  assets: CompleteSTACAssetLinks,
  name: string,
  property: 'name' | 'common_name'
): [string, number] | null {
    throw new Error("STUB");
}

function getSingleBandInfo(
  usableAssets: CompleteSTACAssetLinks,
  singleBandInfo: PresetOption['singleBand']
): AssetRequestInfo | null {
    throw new Error("STUB");
}

export function getRasterStatisticsMinMax(
  stac: CompleteSTACObject,
  presetId: string,
  singleBandInfo: PresetOption['singleBand']
): [number | undefined, number | undefined] {
    throw new Error("STUB");
}

export function getSingleBandPresetOptions(
  stac: CompleteSTACObject,
  singleBandName: string
): PresetOption['singleBand'] {
    throw new Error("STUB");
}

/**
 * Calculate viewport-related min and max raster values from loaded tiles
 * @param tiles - deck.gl tiles
 * @returns [minPixelValue, maxPixelValue]
 */
export function getMinMaxFromTile2DHeaders(tiles: (Tile2DHeader | null)[]): [number, number] {
    throw new Error("STUB");
}

/**
 * Get loading params
 * @param stac STAC Object
 * @param preset Preset for display
 * @return Parameters for loading data
 */
export function getDataSourceParams(
  stac: CompleteSTACObject,
  presetId: string,
  presetOptions?: PresetOption
): DataSourceParams | null {
    throw new Error("STUB");
}

/**
 * Get Bounding Box of STAC object
 * @param stac
 * @return bounding box
 */
export function getSTACBounds(stac: Item | Collection): number[] | null {
  // Check if Item
  if (stac.type === 'Feature') {
    // bbox may be missing
    return stac.bbox || null;
  }

  // Then must be collection
  return stac.extent.spatial.bbox[0];
}

/**
 * Get all eo:band objects from STAC object
 * Falls back to STAC 1.1.0+ core `bands`, normalizing them to the legacy EOBand shape.
 * @param stac  STAC object
 * @return array of eo:band objects or null
 */
export function getEOBands(stac: CompleteSTACObject): EOBand[] | null {
  const assets = getUsableAssets(stac);
  if (!assets || Object.keys(assets).length === 0) {
    return null;
  }

  const eoBands: EOBand[] = [];
  for (const data of Object.values(assets)) {
    const assetBands = data['eo:bands'];
    if (Array.isArray(assetBands) && assetBands.length > 0) {
      eoBands.push(
        ...assetBands.map(band => { throw new Error("STUB"); })
      );
    } else {
      const coreBands: CoreBand[] | undefined = data?.bands as CoreBand[] | undefined;
      if (Array.isArray(coreBands) && coreBands.length > 0) {
        eoBands.push(...coreBands.map(coreBandToEOBand));
      }
    }
  }

  return eoBands;
}

function coreBandToEOBand(band: CoreBand): EOBand {
    throw new Error("STUB");
}

const KNOWN_COMMON_NAMES: ReadonlySet<string> = new Set([
  'coastal',
  'blue',
  'green',
  'red',
  'rededge',
  'yellow',
  'pan',
  'nir',
  'nir08',
  'nir09',
  'cirrus',
  'swir16',
  'swir22',
  'lwir',
  'lwir11',
  'lwir12'
]);

/**
 * If `description` matches a known eo common_name value, return it.
 * This covers STAC items (e.g. from TiTiler) that store the common name
 * in `description` instead of `common_name` / `eo:common_name`.
 */
function inferCommonNameFromDescription(
  description: string | undefined
): CommonNameOfTheBand | undefined {
  if (!description) return undefined;
  const normalized = description.trim().toLowerCase();
  return KNOWN_COMMON_NAMES.has(normalized) ? (normalized as CommonNameOfTheBand) : undefined;
}

/**
 * Filter presets by those that can be used with the given stac item
 * Each preset has a commonNames key, which is a list of eo `common_name` values. Some STAC items
 * may not have assets that span all of these combinations of `common_name`, so this filters the
 * input array.
 * @param stac           STAC object
 * @param presetData  object with requirements for each preset
 * @return An array of preset option ids that can be used with the given STAC item
 */
export function filterAvailablePresets(
  stac: CompleteSTACObject,
  presetData: Record<string, PresetData>
): string[] | null {
  if (!stac) {
    return null;
  }

  const eoBands = getEOBands(stac);

  if (!eoBands) {
    return null;
  }

  const availablePresetIds: string[] = [];
  for (const preset of Object.values(presetData)) {
    const {commonNames, bandCombination} = preset;

    // True if all required common names of preset exist in STAC object
    const allBandsExist = commonNames?.every(commonName =>
      { throw new Error("STUB"); }
    );

    if (allBandsExist || bandCombination === 'single') {
      availablePresetIds.push(preset.id);
    }
  }

  return availablePresetIds;
}

// TODO: would be better to have a generic here to relax the requirement that all input STACs have all extensions we list.
export function getAssets(stac: CompleteSTACObject): CompleteSTACAssetLinks {
  // stac is an Item
  if (stac.type === 'Feature') {
    return stac.assets;
  }

  // stac is a Collection
  // A STAC Collection optionally contains (if it includes the Item Assets Extension) an item_assets
  // key that describes the assets included in every Item in the Collection.
  return stac.item_assets;
}

/**
 * Find usable assets in main assets object
 * The `assets` object can point to many different objects, including original XML or JSON metadata,
 * thumbnails, etc. These aren't usable as image data in Raster Tile Layer.
 * @param stac  STAC object
 * @return asset mapping including only assets usable in Raster Tile Layer
 */
export function getUsableAssets(stac: CompleteSTACObject): CompleteSTACAssetLinks {
  const allAssets = getAssets(stac);
  const usableAssets = {};
  for (const assetName in allAssets) {
    const assetData = allAssets[assetName];

    // We don't require data assets to have the "data" role, but if the asset has a non-data role,
    // we exclude it
    if (
      Array.isArray(assetData.roles) &&
      assetData.roles.some(role =>
        { throw new Error("STUB"); }
      ) &&
      !assetData.roles.includes('data')
    ) {
      continue;
    }

    // raster:bands array exists (legacy STAC 1.0.x)
    if (assetData['raster:bands']) {
      usableAssets[assetName] = assetData;
    } else if (hasCoreBandsWithDataType(assetData)) {
      // STAC 1.1.0+ core bands with data_type
      usableAssets[assetName] = assetData;
    } else if (Array.isArray(assetData['eo:bands']) && assetData['eo:bands'].length > 0) {
      usableAssets[assetName] = assetData;
    }

    // TODO: Could also mark the asset as unusable if the asset has a non-GeoTIFF or COG Media Type
  }

  return usableAssets;
}

function hasCoreBandsWithDataType(assetData: Record<string, unknown>): boolean {
  const bands = assetData?.bands;
  return Array.isArray(bands) && bands.some((band: CoreBand) => { throw new Error("STUB"); });
}

/**
 * Get the max number of requests the TileLayer should be able to send at once
 * With HTTP 1 under Chrome, you can make a max of 6 concurrent requests per domain, so this number
 * should be 6 * number of domains tiles are loaded from.
 * @param stac STAC object
 * @return Number of permissible concurrent requests
 */
export function getMaxRequests(rasterTileServerUrls: []): number {
    throw new Error("STUB");
}

/**
 * Determine if two axis-aligned boxes intersect
 * @param bbox1  axis-aligned box
 * @param bbox2  axis-aligned box
 * @return true if boxes intersect
 */
export function bboxIntersects(bbox1: number[], bbox2: number[]): boolean {
  if (!Array.isArray(bbox1) || bbox1.length !== 4 || !Array.isArray(bbox2) || bbox2.length !== 4) {
    // Invalid input; can't make determination
    return true;
  }

  return !(
    bbox2[0] > bbox1[2] ||
    bbox2[2] < bbox1[0] ||
    bbox2[3] < bbox1[1] ||
    bbox2[1] > bbox1[3]
  );
}

/**
 * Compute zRange of tiles in viewport.
 * Derived from https://github.com/visgl/deck.gl/blob/8d824a4b836fee3bfebe6fc962e0f03d8c1dbd0d/modules/geo-layers/src/terrain-layer/terrain-layer.js#L173-L196
 * @param tiles Array of tiles in current viewport
 */
export function computeZRange(tiles: (Tile2DHeader | null)[] | null): [number, number] | null {
    throw new Error("STUB");
}

/**
 * Create RGBA bitmap array for categorical color scale from categorical color map
 * @param categoricalOptions - color map configuration and min-max values of categorical band
 * @returns typed array with bitmap data
 */
export function generateCategoricalBitmapArray(
  categoricalOptions: CategoricalColormapOptions
): Uint8Array | null {
  const {colorMap, minValue = 0, maxValue = CATEGORICAL_TEXTURE_WIDTH - 1} = categoricalOptions;
  if (!colorMap) {
    return null;
  }
  const colorScaleMaxValue = maxValue - minValue;
  const step = CATEGORICAL_TEXTURE_WIDTH / (colorScaleMaxValue + 1);
  const data = new Uint8Array(CATEGORICAL_TEXTURE_WIDTH * 4);
  for (const [value, color] of colorMap) {
    if (typeof value !== 'number') {
      continue;
    }
    const rgb = hexToRgb(color);
    const minPixel = Math.floor(value * step);
    const maxPixel = Math.floor((value + 1) * step - 1);
    for (let i = minPixel; i <= maxPixel; i++) {
      data.set([...rgb, CATEGORICAL_TEXTURE_WIDTH - 1], i * 4);
    }
  }
  return data;
}

export function timeRangeToStacTemporalInterval(
  stac: StacTypes.STACCollection,
  startDate: string,
  endDate: string
): {startDate: string; endDate: string} {
    throw new Error("STUB");
}
