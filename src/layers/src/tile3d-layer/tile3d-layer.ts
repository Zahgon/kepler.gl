// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {Tile3DLayer as DeckTile3DLayer} from '@deck.gl/geo-layers';
import {COORDINATE_SYSTEM, LightingEffect as DeckLightingEffect} from '@deck.gl/core';
import type {Layer as DeckLayer, LayersList} from '@deck.gl/core';
import {Tiles3DLoader, CesiumIonLoader} from '@loaders.gl/3d-tiles';
import {I3SLoader} from '@loaders.gl/i3s';
import {Tileset3D, Tile3D} from '@loaders.gl/tiles';
import {parsePBRMaterial} from '@luma.gl/gltf';

import Layer from '../base-layer';
import Tile3DLayerIcon from './tile3d-layer-icon';
import {FindDefaultLayerPropsReturnValue} from '../layer-utils';
import {
  LAYER_VIS_CONFIGS,
  LAYER_TYPES,
  DatasetType,
  TILE3D_PROVIDERS,
  Tile3DDatasetMetadata
} from '@kepler.gl/constants';
import {KeplerTable as KeplerDataset, Datasets as KeplerDatasets} from '@kepler.gl/table';
import {VisConfigNumber, BindedLayerCallbacks} from '@kepler.gl/types';

/**
 * @loaders.gl/i3s defines its own COORDINATE_SYSTEM enum with legacy numeric
 * values (e.g. METER_OFFSETS = 2) that newer deck.gl versions no longer accept
 * (deck.gl now uses string constants like "meter-offsets"). This map converts
 * those legacy numeric values to the string constants deck.gl expects.
 */
const LEGACY_COORDINATE_SYSTEM_MAP: Record<number, string> = {
  [-1]: COORDINATE_SYSTEM.DEFAULT,
  [0]: COORDINATE_SYSTEM.CARTESIAN,
  [1]: COORDINATE_SYSTEM.LNGLAT,
  [2]: COORDINATE_SYSTEM.METER_OFFSETS,
  [3]: COORDINATE_SYSTEM.LNGLAT_OFFSETS
};

// Lazily created patched sublayer classes (see getSubLayerClass below).
let _PatchedMeshLayer: any = null;
let _PatchedScenegraphLayer: any = null;

/**
 * Returns true when the deck.gl instance has an active LightingEffect with
 * shadow rendering enabled (i.e. the kepler Light & Shadow effect is on).
 * Used by patched sub-layers to decide whether to override the material's
 * unlit flag: when no lighting effect is active, meshes stay unlit.
 */
function hasActiveLightingEffect(layer: any): boolean {
    throw new Error("STUB");
}

/**
 * Same check but from the top-level KeplerTile3DLayer's own context.
 * Used in updateState to detect lighting on/off transitions.
 */
function _checkLightingActive(context: any): boolean {
    throw new Error("STUB");
}

/**
 * Custom DeckTile3DLayer that catches exceptions in _loadTileset and
 * _updateTileset (which calls selectTiles – an unhandled-promise path
 * where errors like "boundingVolume must contain …" escape).
 * See: https://github.com/visgl/deck.gl/issues/8755
 */
// @ts-expect-error Types have separate declarations of a private property '_loadTileset'.
class KeplerTile3DLayer extends DeckTile3DLayer {
  shouldUpdateState(params: any): boolean {
      throw new Error("STUB");
  }

  // deck.gl Tile3DLayer.updateState only sets `needsUpdate` on cached tile
  // sub-layers when `propsChanged` fires, but NOT when `extensionsChanged`
  // fires (e.g. the shadow module being added/removed). The LayerManager sets
  // `extensionsChanged` only on top-level layers, and it never reaches the
  // MeshLayer / ScenegraphLayer sub-layers inside the tile cache. Override
  // updateState to propagate the flag so every cached tile gets re-rendered
  // with the correct material (lit vs. unlit).
  //
  // Additionally, when the Light & Shadow effect is disabled (but kept in
  // the effects array to avoid cleanup/shader-module removal), no
  // extensionsChanged fires. Detect the lighting active→inactive transition
  // and force sublayer re-creation so models revert to their default (unlit)
  // materials.
  updateState(params: any): void {
      throw new Error("STUB");
  }

  // @ts-ignore override of private method called by deck.gl internals
  private async _loadTileset(tilesetUrl: string) {
      throw new Error("STUB");
  }

  /**
   * Override _updateTileset to catch errors from selectTiles(),
   * which deck.gl calls with .then() but no .catch().
   * Errors from tilesetInitializationPromise (e.g. invalid boundingVolume
   * in child tiles) surface here as unhandled promise rejections.
   */
  // @ts-ignore override of private method
  private _updateTileset(viewports: Record<string, any> | null): void {
      throw new Error("STUB");
  }

  // deck.gl's ScenegraphLayer and MeshLayer do not correctly handle
  // defaultShaderModule changes (extensionsChanged flag):
  //
  // ScenegraphLayer (Google/Cesium 3D tiles): models are created by
  // luma.gl's GLTF pipeline with shader modules baked in.
  // updateState only recreates models when the scenegraph *prop*
  // changes, completely ignoring extensionsChanged. When the shadow
  // module is added/removed, existing models keep their old shaders.
  //
  // MeshLayer (ArcGIS/I3S): getModel() creates the GPU model with PBR
  // shader defines (HAS_BASECOLORMAP etc.) but does not set the
  // corresponding texture bindings (pbr_baseColorSampler etc.).
  // updateState only calls updatePbrMaterialUniforms when pbrMaterial
  // *prop* changes, not when the model is recreated via
  // extensionsChanged. luma.gl skips rendering ("Binding … not found").
  //
  // Fix: override getSubLayerClass to return patched sublayer classes.
  // @ts-ignore protected override
  protected getSubLayerClass(id: string, DefaultClass: any): any {
      throw new Error("STUB");
  }

  /**
   * Override renderLayers to normalize legacy numeric coordinateSystem values
   * on tile content before the base class creates sublayers.
   * @loaders.gl/i3s sets content.coordinateSystem to numeric enum values
   * (e.g. 2 for METER_OFFSETS), but deck.gl now expects string constants.
   */
  renderLayers(): DeckLayer | null | LayersList {
      throw new Error("STUB");
  }

  /**
   * During video/image export, report the layer as not loaded until every
   * selected tile has a renderable sublayer.  Hubble.gl's DeckAdapter and
   * PlotContainer check layer.isLoaded before capturing a frame, so
   * returning false here makes them wait until the LOD transition is
   * complete — no frame is captured with missing tiles.
   */
  get isLoaded(): boolean {
      throw new Error("STUB");
  }
}
(KeplerTile3DLayer as any).layerName = 'KeplerTile3DLayer';

export const TILE3D_LAYER_TYPE = LAYER_TYPES.tile3d;

export type Tile3DLayerVisConfigSettings = {
  opacity: VisConfigNumber;
  pointSize: VisConfigNumber;
};

export type Tile3DLayerVisConfig = {
  opacity: number;
  pointSize: number;
};

export const tile3DVisConfigs = {
  opacity: {
    ...LAYER_VIS_CONFIGS.opacity,
    defaultValue: 1,
    property: 'opacity'
  } as VisConfigNumber,
  pointSize: {
    type: 'number' as const,
    defaultValue: 2,
    label: 'layerVisConfigs.pointSize',
    isRanged: false,
    range: [0.5, 20],
    step: 0.5,
    group: 'display' as const,
    property: 'pointSize',
    allowCustomValue: false
  } as VisConfigNumber
};

const EMPTY_EXTENSIONS: any[] = [];
const DEPTH_TEST_PARAMS = {depthTest: true};

function getTile3DProviderFromUrl(url = ''): (typeof TILE3D_PROVIDERS)[string] | null {
  for (const key of Object.keys(TILE3D_PROVIDERS)) {
    if (url.includes(TILE3D_PROVIDERS[key].urlKey)) {
      return TILE3D_PROVIDERS[key];
    }
  }
  return null;
}

export default class Tile3DLayer extends Layer {
  declare visConfigSettings: Tile3DLayerVisConfigSettings;

  private _cachedDataAndLoader: {
    data: string;
    loadOptions?: Record<string, unknown>;
    loader?: any;
    _cacheKey?: string;
  } | null = null;

  private _layerCallbacks: BindedLayerCallbacks | null = null;
  private _hasFittedBounds = false;

  constructor(props: {dataId: string} & Record<string, any>) {
      throw new Error("STUB");
  }

  static findDefaultLayerProps(dataset: KeplerDataset): FindDefaultLayerPropsReturnValue {
    if (dataset.type !== DatasetType.TILE_3D) {
      return {props: []};
    }

    return {
      props: [
        {
          label: dataset.label,
          isVisible: true,
          color: [255, 255, 255] as [number, number, number]
        }
      ]
    };
  }

  get type(): string {
      throw new Error("STUB");
  }

  get name(): string {
      throw new Error("STUB");
  }

  get requireData(): boolean {
      throw new Error("STUB");
  }

  get requiredLayerColumns(): string[] {
      throw new Error("STUB");
  }

  get layerIcon(): typeof Tile3DLayerIcon {
      throw new Error("STUB");
  }

  get supportedDatasetTypes(): DatasetType[] {
      throw new Error("STUB");
  }

  get visualChannels() {
      throw new Error("STUB");
  }

  shouldRenderLayer(): boolean {
      throw new Error("STUB");
  }

  getHoverData(): any {
    return null;
  }

  formatLayerData(datasets: KeplerDatasets): Record<string, any> {
    const {dataId} = this.config;
    if (!dataId || !datasets[dataId]) {
      return {};
    }

    const dataset = datasets[dataId];
    this.updateLayerMeta(dataset);
    const metadata = (dataset.metadata || {}) as Tile3DDatasetMetadata;

    return {
      tile3dUrl: metadata.tile3dUrl,
      tile3dAccessToken: metadata.tile3dAccessToken
    };
  }

  updateLayerMeta(dataset: KeplerDataset): void {
    if (dataset.type !== DatasetType.TILE_3D) {
      return;
    }
    const metadata = (dataset.metadata || {}) as Tile3DDatasetMetadata;
    const provider = getTile3DProviderFromUrl(metadata.tile3dUrl);
    this.updateMeta({
      provider,
      attribution: provider?.attribution ?? null
    });
  }

  _getDataAndLoaderOptions(
    tileUrl: string,
    accessToken?: string
  ): {data: string; loadOptions?: Record<string, unknown>; loader?: any} {
      throw new Error("STUB");
  }

  _onTilesetLoad = (tileset3d: Tileset3D): void => {
      throw new Error("STUB");
  };

  _extractBoundsFromTileset(tileset3d: Tileset3D): void {
      throw new Error("STUB");
  }

  _onTileLoad = (tile: Tile3D): void => {
      throw new Error("STUB");
  };

  _onTileUnload = (_tile: Tile3D): void => {
      throw new Error("STUB");
  };

  renderLayer(opts: any): KeplerTile3DLayer[] {
      throw new Error("STUB");
  }
}
