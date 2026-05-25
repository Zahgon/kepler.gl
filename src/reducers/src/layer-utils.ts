// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import Console from 'global/console';

import {GEOCODER_LAYER_ID, LIGHT_AND_SHADOW_EFFECT} from '@kepler.gl/constants';
import {Layer as DeckLayer} from '@deck.gl/core';
type DeckLayerProps = any;
import {
  Field,
  LayerVisConfig,
  TooltipField,
  CompareType,
  SplitMapLayers,
  Editor,
  Feature,
  FeatureSelectionContext,
  BindedLayerCallbacks,
  LayerCallbacks,
  Viewport
} from '@kepler.gl/types';
import {
  FindDefaultLayerPropsReturnValue,
  FindDefaultLayerProps,
  Layer,
  LayerClassesType,
  OVERLAY_TYPE_CONST,
  getEditorLayer
} from '@kepler.gl/layers';

import KeplerTable from '@kepler.gl/table';
import {VisState} from '@kepler.gl/schemas';
import {isFunction, getMapLayersFromSplitMaps, DataRow} from '@kepler.gl/utils';
import {arrayMove} from '@kepler.gl/common-utils';

import {ThreeDBuildingLayer} from '@kepler.gl/deckgl-layers';

export type LayersToRender = {
  [layerId: string]: boolean;
};

export type AggregationLayerHoverData = {
  points: any[];
  colorValue?: any;
  elevationValue?: any;
  aggregatedData?: Record<
    string,
    {
      measure: string;
      value?: any;
    }
  >;
};

export type LayerHoverProp = {
  data: DataRow | AggregationLayerHoverData | null;
  fields: Field[];
  fieldsToShow: TooltipField[];
  layer: Layer;
  primaryData?: DataRow | AggregationLayerHoverData | null;
  compareType?: CompareType;
  currentTime?: VisState['animationConfig']['currentTime'];
};

/**
 * Find default layers from fields
 */
export function findDefaultLayer(dataset: KeplerTable, layerClasses: LayerClassesType): Layer[] {
  if (!dataset) {
    return [];
  }

  const layerProps = (Object.keys(layerClasses) as Array<keyof LayerClassesType>).reduce(
    (previous, lc) => {
          throw new Error("STUB");
      },
    [] as (FindDefaultLayerProps & {type: string})[]
  );

  // go through all layerProps to create layer
  return layerProps.map(props => {
      throw new Error("STUB");
  });
}

/**
 * Applies `patch` to `config.visConfig` only for layers whose `dataId` is in `datasetIdsToPatch`.
 * Layers for datasets that were already on the map are left unchanged — `addDataToMap`
 * Keys whose patch value is `undefined` are skipped so existing visConfig is not cleared.
 */
export function mergeLayerVisConfigForNewDatasets(
  state: VisState,
  patch: Partial<LayerVisConfig> | undefined,
  datasetIdsToPatch: string[]
): VisState {
  if (!patch || !Object.keys(patch).length) {
    return state;
  }

  const hasDefinedPatchValue = (Object.keys(patch) as Array<keyof LayerVisConfig>).some(
    key => { throw new Error("STUB"); }
  );
  if (!hasDefinedPatchValue) {
    return state;
  }

  const datasetIdSet = new Set(datasetIdsToPatch);

  return {
    ...state,
    layers: state.layers.map(layer => {
        throw new Error("STUB");
    })
  };
}

type MinVisStateForLayerData = {
  datasets: VisState['datasets'];
  animationConfig: VisState['animationConfig'];
};

/**
 * Calculate layer data based on layer type, col Config,
 * return updated layer if colorDomain, dataMap has changed.
 * Also, returns updated layer in case the input layer was in invalid state.
 * Adds an error message to the layer in case of an exception.
 */
export function calculateLayerData<S extends MinVisStateForLayerData>(
  layer: Layer,
  state: S,
  oldLayerData?: any
): {
  layerData: any;
  layer: Layer;
} {
  let layerData;
  try {
    // Make sure the layer updates data after an error
    if (!layer.isValid) {
      layer._oldDataUpdateTriggers = undefined;
    }

    if (!layer.type || !layer.hasAllColumns() || !layer.config.dataId) {
      return {layer, layerData: {}};
    }

    layerData = layer.formatLayerData(state.datasets, oldLayerData);

    // At this point the data for the layer is updated without errors
    if (!layer.isValid) {
      // Switch to visible after an error
      layer = layer.updateLayerConfig({
        isVisible: true
      });
    }
    layer.isValid = true;
    layer.errorMessage = null;
  } catch (err) {
    Console.error(err);
    layer = layer.updateLayerConfig({
      isVisible: false
    });
    layer.isValid = false;

    layer.errorMessage =
      err instanceof Error && err.message ? err.message.substring(0, 100) : 'Unknown error';

    layerData = {};
  }

  return {
    layer,
    layerData
  };
}

/**
 * Calculate props passed to LayerHoverInfo
 */
export function getLayerHoverProp({
  animationConfig,
  interactionConfig,
  hoverInfo,
  layers,
  layersToRender,
  datasets
}: {
  interactionConfig: VisState['interactionConfig'];
  animationConfig: VisState['animationConfig'];
  hoverInfo: VisState['hoverInfo'];
  layers: VisState['layers'];
  layersToRender: LayersToRender;
  datasets: VisState['datasets'];
}): LayerHoverProp | null {
  if (interactionConfig.tooltip.enabled && hoverInfo && hoverInfo.picked) {
    // if anything hovered
    const {object, layer: overlay} = hoverInfo;

    // deckgl layer to kepler-gl layer
    const layer = layers[overlay.props.idx];

    // NOTE: for binary format GeojsonLayer, deck will return object=null but hoverInfo.index >= 0
    if (
      (object || hoverInfo.index >= 0) &&
      layer &&
      layer.getHoverData &&
      layersToRender[layer.id]
    ) {
      // if layer is visible and have hovered data
      const {
        config: {dataId}
      } = layer;
      if (!dataId) {
        return null;
      }
      const {dataContainer, fields} = datasets[dataId];
      const data: DataRow | null = layer.getHoverData(
        object || hoverInfo.index,
        dataContainer,
        fields,
        animationConfig,
        hoverInfo
      );
      if (!data) {
        return null;
      }
      const fieldsToShow = interactionConfig.tooltip.config.fieldsToShow[dataId];

      return {
        data,
        fields,
        fieldsToShow,
        layer,
        currentTime: animationConfig.currentTime
      };
    }
  }

  return null;
}

export function renderDeckGlLayer(props: any, layerCallbacks: {[key: string]: any}) {
    throw new Error("STUB");
}

export function isLayerRenderable(layer: Layer, layerData) {
    throw new Error("STUB");
}

export function isLayerVisible(layer, mapLayers) {
    throw new Error("STUB");
}

// Prepare a dict of layers rendered by the deck.gl
// Note, isVisible: false layer is passed to deck.gl here
// return {[id]: true \ false}
export function prepareLayersForDeck(
  layers: Layer[],
  layerData: VisState['layerData']
): {
  [key: string]: boolean;
} {
    throw new Error("STUB");
}

// Prepare a dict of rendered layers rendered in the map
// This includes only the visibile layers for single map view and split map view
// return {[id]: true \ false}
export function prepareLayersToRender(
  layers: Layer[],
  layerData: VisState['layerData'],
  mapLayers?: SplitMapLayers | undefined | null
): LayersToRender {
    throw new Error("STUB");
}

type CustomDeckLayer = DeckLayer<DeckLayerProps>;

export function getCustomDeckLayers(deckGlProps?: any): [CustomDeckLayer[], CustomDeckLayer[]] {
    throw new Error("STUB");
}

export type ComputeDeckLayersProps = {
  mapIndex?: number;
  mapboxApiAccessToken?: string;
  mapboxApiUrl?: string;
  primaryMap?: boolean;
  layersForDeck?: {[key: string]: boolean};
  editorInfo?: {
    editor: Editor;
    editorMenuActive: boolean;
    onSetFeatures: (features: Feature[]) => any;
    setSelectedFeature: (
      feature: Feature | null,
      selectionContext?: FeatureSelectionContext
    ) => any;
    onApplyPolygonFilterAll?: (feature: Feature) => any;
    featureCollection: {
      type: string;
      features: Feature[];
    };
    selectedFeatureIndexes: number[];
    viewport: Viewport;
  };
};

export function bindLayerCallbacks(
  layerCallbacks: LayerCallbacks = {},
  idx: number
): BindedLayerCallbacks {
    throw new Error("STUB");
}

// eslint-disable-next-line complexity
export function computeDeckLayers(
  {visState, mapState, mapStyle}: any,
  options?: ComputeDeckLayersProps,
  layerCallbacks?: LayerCallbacks,
  deckGlProps?: any
): Layer[] {
    throw new Error("STUB");
}

export function getLayerOrderFromLayers<T extends {id: string}>(layers: T[]): string[] {
  return layers.map(({id}) => { throw new Error("STUB"); });
}

export function reorderLayerOrder(
  layerOrder: VisState['layerOrder'],
  originLayerId: string,
  destinationLayerId: string
): VisState['layerOrder'] {
  const activeIndex = layerOrder.indexOf(originLayerId);
  const overIndex = layerOrder.indexOf(destinationLayerId);

  return arrayMove(layerOrder, activeIndex, overIndex);
}

export function addLayerToLayerOrder(
  layerOrder: VisState['layerOrder'],
  layerId: string
): string[] {
    throw new Error("STUB");
}

export function getLayerHoverPropValue(
  data: DataRow | AggregationLayerHoverData | null | undefined,
  fieldIndex: number
) {
    throw new Error("STUB");
}

/** Checks if any Deck layers are in the process of loading. */
export function areAnyDeckLayersLoading(layers: DeckLayer[]): boolean {
  return layers.some(
    // layer.isLoaded changes frequently in Deck (even on hover) so we check additional properties
    layer => { throw new Error("STUB"); }
  );
}
