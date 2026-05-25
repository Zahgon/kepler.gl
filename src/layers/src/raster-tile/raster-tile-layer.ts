// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {COORDINATE_SYSTEM, Layer as DeckLayer} from '@deck.gl/core';
import {TileLayer, GeoBoundingBox} from '@deck.gl/geo-layers';
import {PMTilesSource, PMTilesTileSource} from '@loaders.gl/pmtiles';
import type {TypedArray} from '@loaders.gl/loader-utils';
import type {TextureProps} from '@luma.gl/core';
type Texture2DProps = Partial<TextureProps> & Record<string, any>;
import memoize from 'lodash/memoize';

import {PathLayer} from '@deck.gl/layers';
import {DatasetType, PMTilesType, LAYER_TYPES} from '@kepler.gl/constants';
import {RasterLayer, RasterMeshLayer} from '@kepler.gl/deckgl-layers';
import {
  LayerBaseConfig,
  LayerColorConfig,
  LayerHeightConfig,
  VisualChannel,
  VisConfigColorRange,
  VisConfigSelection,
  VisConfigBoolean,
  VisConfigInput,
  VisConfigRange,
  VisConfigNumber
} from '@kepler.gl/types';

import {notNullorUndefined} from '@kepler.gl/common-utils';
import {Datasets, KeplerTable as KeplerDataset, VectorTileMetadata} from '@kepler.gl/table';
import {getApplicationConfig} from '@kepler.gl/utils';

import {
  rasterVisConfigs,
  PRESET_OPTIONS,
  DATA_SOURCE_COLOR_DEFAULTS,
  HIGH_BIT_COLOR_DEFAULTS
} from './config';
import {getModules} from './gpu-utils';
import {getSTACImageRequests, loadImages, loadTerrain} from './image';
import RasterIcon from './raster-tile-icon';
import {
  getDataSourceParams,
  getDataType,
  getMaxRequests,
  getUsableAssets,
  bboxIntersects,
  computeZRange,
  getSTACBounds,
  getEOBands,
  filterAvailablePresets,
  getSingleBandPresetOptions,
  getImageMinMax,
  getMinMaxFromTile2DHeaders
} from './raster-tile-utils';
import {
  GetTileDataCustomProps,
  GetTileDataDefaultProps,
  GetTileDataProps,
  RenderSubLayersProps,
  GetTileDataOutput,
  DataSourceParams,
  KeplerRasterDataset,
  Tile2DHeader,
  PresetOption,
  CompleteSTACObject
} from './types';

import {FindDefaultLayerPropsReturnValue} from '../layer-utils';
import {default as KeplerLayer, LayerBaseConfigPartial} from '../base-layer';

/**
 * Extract attribution from STAC metadata providers array.
 * STAC Items carry providers in properties.providers, Collections at top-level.
 * Falls back to collection name or title when providers are absent.
 * Returns null when no meaningful attribution can be determined.
 */
function extractSTACAttribution(stac: CompleteSTACObject): {title: string; url: string} | null {
  const providers = (stac as any).providers || (stac as any).properties?.providers;
  if (Array.isArray(providers) && providers.length > 0) {
    const producer = providers.find(p => { throw new Error("STUB"); });
    const host = providers.find(p => { throw new Error("STUB"); });
    const provider = producer || host || providers[0];
    if (provider?.name) {
      return {title: provider.name, url: provider.url || ''};
    }
  }

  const title = (stac as any).title || (stac as any).properties?.title || (stac as any).collection;
  if (title && typeof title === 'string') {
    const selfLink = ((stac as any).links || []).find(l => { throw new Error("STUB"); });
    return {title, url: selfLink?.href || ''};
  }

  return null;
}

// Adjust tileSize to devicePixelRatio, but not higher than 2 to reduce requests to server
const devicePixelRatio: number = Math.min(
  2,
  (typeof window !== 'undefined' && window.devicePixelRatio) || 1
);

// Global counter that represents the number of tiles currently being loaded across all the raster tile layers
let tilesBeingLoaded = 0;

// This is a temp solution to track loading
export const getNumRasterTilesBeingLoaded = () => {
  return tilesBeingLoaded;
};

export const LOAD_ELEVATION_AFTER_ZOOM = 8.9;

const getShouldLoadTerrain = (stac, mapState, visConfig) => {
    throw new Error("STUB");
};

export type RasterTileLayerVisConfigCommonSettings = {
  opacity: VisConfigNumber;
  enableTerrain: VisConfigBoolean;
  enableTerrainTopView: VisConfigBoolean;
  showTileBorders: VisConfigBoolean;
  zoomOffset: VisConfigNumber;
};

export type RasterTileLayerVisConfigSettings = RasterTileLayerVisConfigCommonSettings & {
  preset: VisConfigSelection;
  useSTACSearching: VisConfigBoolean;
  stacSearchProvider: VisConfigSelection;
  startDate: VisConfigInput;
  endDate: VisConfigInput;
  dynamicColor: VisConfigBoolean;
  colormapId: VisConfigSelection;
  colorRange: VisConfigColorRange;
  linearRescalingFactor: VisConfigRange;
  nonLinearRescaling: VisConfigBoolean;
  gammaContrastFactor: VisConfigNumber;
  sigmoidalContrastFactor: VisConfigNumber;
  sigmoidalBiasFactor: VisConfigNumber;
  saturationValue: VisConfigNumber;
  filterEnabled: VisConfigBoolean;
  filterRange: VisConfigRange;
  _stacQuery: VisConfigInput;
  singleBandName: VisConfigSelection;
  bandOverrides: VisConfigInput;
};

type RasterTileLayerMeta = {
  zRange: number[] | null;
};

export default class RasterTileLayer extends KeplerLayer {
  declare visConfigSettings: RasterTileLayerVisConfigSettings;
  declare meta: RasterTileLayerMeta;

  /** Min bands image data value, based on the current viewport */
  minViewportPixelValue = Infinity;
  /** Max bands image data value, based on the current viewport */
  maxViewportPixelValue = -Infinity;
  /** Memoized method that calculates data source params */

  /** Callback to trigger a map redraw (stored from layerCallbacks) */
  onRedrawNeeded: (() => void) | undefined;
  /** Track the last rendered preset to detect changes */
  _lastRenderedPreset: string | undefined;
  /** Timeout ID for deferred redraws */
  _redrawTimeout: ReturnType<typeof setTimeout> | undefined;

  getDataSourceParams: (
    stac: CompleteSTACObject,
    preset: string,
    presetOptions: PresetOption
  ) => DataSourceParams | null;

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  constructor(props) {
      throw new Error("STUB");
  }

  static findDefaultLayerProps(dataset: KeplerDataset): FindDefaultLayerPropsReturnValue {
    if (dataset.type !== DatasetType.RASTER_TILE) {
      return {props: []};
    }

    const newLayerProp = {
      dataId: dataset.id,
      label: dataset.label,
      isVisible: true
    };

    return {props: [newLayerProp]};
  }

  get type(): string {
      throw new Error("STUB");
  }

  get name(): string {
      throw new Error("STUB");
  }

  get layerIcon(): KeplerLayer['layerIcon'] {
      throw new Error("STUB");
  }

  get supportedDatasetTypes(): DatasetType[] {
      throw new Error("STUB");
  }

  get visualChannels(): Record<string, VisualChannel> {
      throw new Error("STUB");
  }

  get requireData(): boolean {
      throw new Error("STUB");
  }

  getDefaultLayerConfig(
    props: LayerBaseConfigPartial
  ): LayerBaseConfig & Partial<LayerColorConfig & LayerHeightConfig> {
    return {
      ...super.getDefaultLayerConfig(props),
      colorField: {
        analyzerType: '',
        name: 'Category',
        format: '',
        type: 'string',
        fieldIdx: -1,
        valueAccessor: () => { throw new Error("STUB"); },
        displayName: 'Category'
      }
    };
  }

  getHoverData() {
    return null;
  }

  // We can render without columns, so we redefine this method
  shouldRenderLayer(): boolean {
      throw new Error("STUB");
  }

  formatLayerData(datasets: Datasets, oldLayerData?: any) {
    const {dataId} = this.config;
    if (!notNullorUndefined(dataId)) {
      return {};
    }
    const dataset = datasets[dataId];

    // call updateData to updateLayerMeta
    const dataUpdateTriggers = this.getDataUpdateTriggers(dataset);
    const triggerChanged = this.getChangedTriggers(dataUpdateTriggers);

    if (triggerChanged && triggerChanged.getMeta) {
      this.updateLayerMeta(dataset as KeplerRasterDataset);
    }

    let tileSource: PMTilesTileSource | null = null;
    if (dataset.metadata?.pmtilesType === PMTilesType.RASTER) {
      const metadataUrl = dataset.metadata.metadataUrl;
      // use the old tile source if it exists and matches the new metadataUrl
      const {dataset: oldDataset, tileSource: oldTileSource} = oldLayerData || {};
      if (oldDataset === dataset && oldTileSource?.data === metadataUrl) {
        tileSource = oldLayerData.tileSource;
      } else {
        tileSource = metadataUrl ? PMTilesSource.createDataSource(metadataUrl, {}) : null;
      }
    }

    return {dataset, tileSource};
  }

  updateLayerMeta(dataset: KeplerRasterDataset): void {
    if (dataset.type !== DatasetType.RASTER_TILE) {
      return;
    }

    const stac = dataset.metadata;
    if (stac.pmtilesType === PMTilesType.RASTER) {
      const meta: Record<string, any> = {bounds: stac.bounds};
      const firstAttribution =
        Array.isArray(stac.attributions) && stac.attributions.length > 0
          ? stac.attributions[0]
          : null;
      if (typeof firstAttribution === 'string' && firstAttribution) {
        meta.attribution = {title: firstAttribution, url: ''};
      }
      return this.updateMeta(meta);
    }

    const bounds = getSTACBounds(stac);
    if (bounds) {
      // If a STAC Item (i.e. stac.type === 'Feature'), then set map bounds.
      // But we don't want to set bounds for Landsat or Sentinel because it would zoom out to zoom
      // 0, and we don't have low-zoom tiles.
      if (stac.type === 'Feature') {
        this.updateMeta({bounds});
      }
    }

    const attribution = extractSTACAttribution(stac);
    if (attribution) {
      this.updateMeta({attribution});
    }
  }

  /**
   * Run when adding a new dataset
   */
  setInitialLayerConfig(dataset: KeplerDataset): RasterTileLayer {
    const stac = dataset?.metadata as GetTileDataCustomProps['stac'];

    if (!stac) {
      return this;
    }

    if (stac.pmtilesType === PMTilesType.RASTER) {
      return this;
    }

    // When a STAC Collection is added, useStacSearching should be true to prevent a black screen
    this.updateLayerVisConfig({
      useSTACSearching: stac.type === 'Collection'
    });

    // Set singleBandName if there is only one band
    const availableBands = getEOBands(stac) || [];
    if (availableBands?.length === 1) {
      this.updateLayerVisConfig({singleBandName: availableBands[0].name});
    }

    // Change the preset if the default one is not allowed
    const availablePresets = filterAvailablePresets(stac, PRESET_OPTIONS);
    if (
      availablePresets?.length &&
      !availablePresets?.includes(this.visConfigSettings.preset.defaultValue as string)
    ) {
      this.updateLayerVisConfig({preset: availablePresets[0]});
    }

    // Apply improved image processing props only for non single band modes
    const preset = this.config.visConfig.preset;
    const colorDefaults = DATA_SOURCE_COLOR_DEFAULTS[stac.id];
    if (preset !== 'singleBand') {
      if (colorDefaults) {
        this.updateLayerVisConfig(colorDefaults);
      } else {
        const usableAssets = getUsableAssets(stac);
        const dtype = getDataType(usableAssets);
        if (dtype && dtype !== 'uint8' && dtype !== 'float32' && dtype !== 'float64') {
          this.updateLayerVisConfig(HIGH_BIT_COLOR_DEFAULTS);
        }
      }
    }

    /*
    LandSat specifies temporal bounds but the valid data is after end date
    const updatedDates = timeRangeToStacTemporalInterval(
      stac as StacTypes.STACCollection,
      this.config.visConfig.startDate,
      this.config.visConfig.endDate
    );
    this.updateLayerVisConfig(updatedDates);
    */

    return this;
  }

  /**
   * Update zRange of viewport. This is necessary so that tiles in extruded mode are shown properly
   * at high elevations: https://github.com/foursquare/studio-monorepo/pull/1892/files
   * Derived from https://github.com/visgl/deck.gl/blob/8d824a4b836fee3bfebe6fc962e0f03d8c1dbd0d/modules/geo-layers/src/terrain-layer/terrain-layer.js#L173-L196
   *
   * @param tiles Array of tiles in current viewport
   */
  onViewportLoad(tiles: (Tile2DHeader | null)[]): void {
      throw new Error("STUB");
  }

  /**
   * Update viewport-related minPxelValue and maxPixelValue
   * @param tiles - deck.gl tiles
   */
  updateMinMaxPixelValue(tiles: (Tile2DHeader | null)[]): void {
      throw new Error("STUB");
  }

  /**
   * Calculate min and max values of input raster band image properties
   * and update `minBandsValue` and `maxBandsValue`
   * @param images - raster band image properties
   * @return [min, max] pixel values for the tile
   */
  getMinMaxPixelValues(images: Texture2DProps[] | null): [number, number] {
    let minPixelValue = Infinity;
    let maxPixelValue = -Infinity;
    if (images) {
      for (const image of images) {
        const [min, max] = getImageMinMax(image.data as TypedArray);
        if (typeof min === 'number') {
          minPixelValue = Math.min(min, minPixelValue);
        }
        if (typeof max === 'number') {
          maxPixelValue = Math.max(max, maxPixelValue);
        }
      }
    }
    return [minPixelValue, maxPixelValue];
  }

  // generate a deck layer
  renderLayer(opts): TileLayer<any>[] {
      throw new Error("STUB");
  }

  private renderStacLayer(opts): TileLayer<any>[] {
      throw new Error("STUB");
  }

  private renderPMTilesLayer(opts): TileLayer<any>[] {
      throw new Error("STUB");
  }

  async getTileData(props: GetTileDataProps): Promise<GetTileDataOutput> {
    const {
      shouldLoadTerrain,
      globalBounds,
      bbox: {west, south, east, north},
      index: {z: zoom}
    } = props;

    if (globalBounds && !bboxIntersects(globalBounds, [west, south, east, north])) {
      // tile is outside of STAC object's bounding box; don't fetch tile
      return null;
    }

    const assetRequests = await getSTACImageRequests(props);
    // No assets to load, most likely due to props being invalid/unsupported
    if (!assetRequests) {
      // We still issue the loadTerrain request if applicable
      const terrain =
        shouldLoadTerrain &&
        LOAD_ELEVATION_AFTER_ZOOM < zoom &&
        (await loadTerrain({
          boundsForGeometry: [west, north, east, south],
          index: props.index,
          signal: props.signal,
          rasterTileServerUrls: props.stac.rasterTileServerUrls || [],
          rasterServerMaxRetries: props.stac.rasterServerMaxRetries,
          rasterServerRetryDelay: props.stac.rasterServerRetryDelay,
          rasterServerServerErrorsToRetry: props.stac.rasterServerServerErrorsToRetry,
          rasterServerMaxPerServerRequests: props.stac.rasterServerMaxPerServerRequests
        }));
      return {images: null, ...(terrain ? {terrain} : {})};
    }

    tilesBeingLoaded++;

    // Wrap loading images into a try/catch because tiles that are only briefly in view will be
    // aborted. The `AbortController.abort()` creates a DOMException error.
    // Note that since loading is async, try/catch will only work when awaited inside the try block
    try {
      const [images, terrain] = await Promise.all([
        loadImages(assetRequests, props.colormapId, {
          colorMap: props.categoricalColorMap,
          minValue: props.minCategoricalBandValue,
          maxValue: props.maxCategoricalBandValue
        }),
        shouldLoadTerrain && LOAD_ELEVATION_AFTER_ZOOM < zoom
          ? loadTerrain({
              boundsForGeometry: [west, north, east, south],
              index: props.index,
              signal: props.signal,
              rasterTileServerUrls: props.stac.rasterTileServerUrls || [],
              rasterServerMaxRetries: props.stac.rasterServerMaxRetries,
              rasterServerRetryDelay: props.stac.rasterServerRetryDelay,
              rasterServerServerErrorsToRetry: props.stac.rasterServerServerErrorsToRetry,
              rasterServerMaxPerServerRequests: props.stac.rasterServerMaxPerServerRequests
            })
          : null
      ]);

      const [min, max] = this.getMinMaxPixelValues(images.imageBands);
      tilesBeingLoaded--;

      // Add terrain data only if we requested it above
      return {
        images,
        ...(terrain ? {terrain} : {}),
        minPixelValue: min,
        maxPixelValue: max
      };
    } catch (error) {
      tilesBeingLoaded--;
      if ((error as any).name === 'AbortError') {
        // tile was aborted
        return null;
      }

      // Some other unhandled error
      throw error;
    }
  }

  async getTileDataPMTiles(
    props: GetTileDataDefaultProps & {
      shouldLoadTerrain: boolean;
      metadata: {
        rasterTileServerUrls: string[];
        rasterServerMaxRetries?: number;
        rasterServerRetryDelay?: number;
        rasterServerServerErrorsToRetry?: number[];
        rasterServerMaxPerServerRequests?: number;
      };
      globalBounds: DataSourceParams['globalBounds'];
    },
    tileSource
  ): Promise<any> {
      throw new Error("STUB");
  }
}

function renderSubLayersStac(props: RenderSubLayersProps): DeckLayer<any> | DeckLayer<any>[] {
    throw new Error("STUB");
}

function renderSubLayersPMTiles(props: {
  id: string;
  data: any;
  tileSource: any;
  showTileBorders: boolean;
  minZoom: number;
  maxZoom: number;
  tile: any;
}) {
    throw new Error("STUB");
}

function getRasterLayerPMTiles(props: {id: string; data: any; tile: any}) {
    throw new Error("STUB");
}
