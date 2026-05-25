// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import bbox from '@turf/bbox';
import copy from 'copy-to-clipboard';
import deepmerge from 'deepmerge';
import {console as Console} from 'global/window';
import cloneDeep from 'lodash/cloneDeep';
import get from 'lodash/get';
import isEqual from 'lodash/isEqual';
import pick from 'lodash/pick';
import uniq from 'lodash/uniq';
import xor from 'lodash/xor';
import Task, {disableStackCapturing, withTask} from 'react-palm/tasks';
// Tasks
import {
  DELAY_TASK,
  ACTION_TASK,
  LOAD_FILE_TASK,
  PROCESS_FILE_DATA,
  UNWRAP_TASK
} from '@kepler.gl/tasks';
// Actions
import {
  addNotification,
  ActionTypes,
  CreateNewDatasetSuccessPayload,
  MapStateActions,
  ReceiveMapConfigPayload,
  VisStateActions,
  applyLayerConfig,
  createNewDatasetSuccess,
  layerConfigChange,
  layerTypeChange,
  layerVisConfigChange,
  layerVisualChannelConfigChange,
  loadFileStepSuccess,
  loadFilesErr,
  loadFilesSuccess,
  loadNextFile,
  nextFileBatch,
  setFilter,
  processFileContent,
  fitBounds as fitMapBounds,
  toggleLayerForMap,
  applyFilterConfig,
  SetLoadingIndicatorPayload
} from '@kepler.gl/actions';

// Utils
import {
  FILTER_UPDATER_PROPS,
  addNewLayersToSplitMap,
  snapToMarks,
  applyFilterFieldName,
  applyFiltersToDatasets,
  arrayInsert,
  computeSplitMapLayers,
  adjustValueToFilterDomain,
  errorNotification,
  featureToFilterValue,
  filterDatasetCPU,
  generatePolygonFilter,
  getDefaultFilter,
  getFilterIdInFeature,
  getTimeWidgetTitleFormatter,
  isInRange,
  isObject,
  isPlainObject,
  isRgbColor,
  parseFieldValue,
  removeLayerFromSplitMaps,
  set,
  updateFilterPlot,
  removeFilterPlot,
  isLayerAnimatable,
  isSideFilter,
  getApplicationConfig
} from '@kepler.gl/utils';
import {generateHashId, toArray} from '@kepler.gl/common-utils';
// Mergers
import {
  ANIMATION_WINDOW,
  BASE_SPEED,
  COMPARE_TYPES,
  DEFAULT_TEXT_LABEL,
  EDITOR_MODES,
  FILTER_TYPES,
  FILTER_VIEW_TYPES,
  FPS,
  LIGHT_AND_SHADOW_EFFECT,
  DISTANCE_FOG_TYPE,
  SURFACE_FOG_TYPE,
  MAX_DEFAULT_TOOLTIPS,
  PLOT_TYPES,
  SORT_ORDER,
  SYNC_TIMELINE_MODES,
  CHANNEL_SCALES,
  SCALE_TYPES,
  INITIAL_ANNOTATION_KIND,
  INITIAL_ANNOTATION_ANGLE,
  INITIAL_ANNOTATION_ARM_LENGTH,
  INITIAL_ANNOTATION_TEXT_WIDTH,
  INITIAL_ANNOTATION_TEXT_HEIGHT,
  INITIAL_ANNOTATION_LINE_WIDTH,
  INITIAL_ANNOTATION_LINE_COLOR,
  AnnotationKind
} from '@kepler.gl/constants';
import {LAYER_ID_LENGTH, Layer, LayerClasses} from '@kepler.gl/layers';
import {
  apply_,
  compose_,
  filterOutById,
  merge_,
  payload_,
  pick_,
  removeElementAtIndex,
  swap_
} from './composer-helpers';
import {isValidMerger, mergeStateFromMergers} from './merger-handler';
import {
  VIS_STATE_MERGERS,
  createLayerFromConfig,
  parseLayerConfig,
  serializeFilter,
  serializeLayer,
  serializeVisState,
  validateLayerWithData
} from './vis-state-merger';

import KeplerGLSchema, {Merger, PostMergerPayload, VisState} from '@kepler.gl/schemas';

import {
  Filter,
  InteractionConfig,
  AnimationConfig,
  FilterAnimationConfig,
  Editor,
  Field,
  LayerVisConfig,
  TimeRangeFilter,
  Annotation,
  AnnotationPropsPartial
} from '@kepler.gl/types';
import {Loader} from '@loaders.gl/loader-utils';

import {
  Datasets,
  assignGpuChannel,
  copyTableAndUpdate,
  createNewDataEntry,
  pinTableColumns,
  setFilterGpuMode,
  sortDatasetByColumn
} from '@kepler.gl/table';
import {findFieldsToShow} from './interaction-utils';
import {
  calculateLayerData,
  findDefaultLayer,
  getLayerOrderFromLayers,
  mergeLayerVisConfigForNewDatasets
} from './layer-utils';
import {getPropValueToMerger, hasPropsToMerge} from './merger-handler';
import {mergeDatasetsByOrder} from './vis-state-merger';
import {
  fixEffectOrder,
  getAnimatableVisibleLayers,
  getIntervalBasedAnimationLayers,
  mergeTimeDomains,
  adjustValueToAnimationWindow,
  updateTimeFilterPlotType,
  getDefaultTimeFormat,
  LayerToFilterTimeInterval,
  TIME_INTERVALS_ORDERED,
  mergeFilterDomain,
  initCustomPaletteByCustomScale
} from '@kepler.gl/utils';
import {createEffect} from '@kepler.gl/effects';
import {PayloadAction} from '@reduxjs/toolkit';

import {findMapBounds} from './data-utils';

// react-palm
// disable capture exception for react-palm call to withTask
disableStackCapturing();

/**
 * Updaters for `visState` reducer. Can be used in your root reducer to directly modify kepler.gl's state.
 * Read more about [Using updaters](../advanced-usage/using-updaters.md)
 *
 * @public
 * @example
 *
 * import keplerGlReducer, {visStateUpdaters} from '@kepler.gl/reducers';
 * // Root Reducer
 * const reducers = combineReducers({
 *  keplerGl: keplerGlReducer,
 *  app: appReducer
 * });
 *
 * const composedReducer = (state, action) => {
 *  switch (action.type) {
 *    case 'CLICK_BUTTON':
 *      return {
 *        ...state,
 *        keplerGl: {
 *          ...state.keplerGl,
 *          foo: {
 *             ...state.keplerGl.foo,
 *             visState: visStateUpdaters.enlargeFilterUpdater(
 *               state.keplerGl.foo.visState,
 *               {idx: 0}
 *             )
 *          }
 *        }
 *      };
 *  }
 *  return reducers(state, action);
 * };
 *
 * export default composedReducer;
 */
/* eslint-disable @typescript-eslint/no-unused-vars */
// @ts-ignore
const visStateUpdaters = null;
/* eslint-enable @typescript-eslint/no-unused-vars */

export const defaultInteractionConfig: InteractionConfig = {
  tooltip: {
    id: 'tooltip',
    label: 'interactions.tooltip',
    enabled: true,
    config: {
      fieldsToShow: {},
      compareMode: false,
      compareType: COMPARE_TYPES.ABSOLUTE
    }
  },
  geocoder: {
    id: 'geocoder',
    label: 'interactions.geocoder',
    enabled: false,
    position: null,
    config: {
      limitSearch: false
    }
  },
  brush: {
    id: 'brush',
    label: 'interactions.brush',
    enabled: false,
    config: {
      // size is in km
      size: 0.5
    }
  },
  coordinate: {
    id: 'coordinate',
    label: 'interactions.coordinate',
    enabled: false,
    position: null
  }
};

export const DEFAULT_ANIMATION_CONFIG: AnimationConfig = {
  domain: null,
  currentTime: null,
  speed: 1,
  isAnimating: false,
  timeSteps: null,
  timeFormat: null,
  timezone: null,
  defaultTimeFormat: null,
  hideControl: false,
  duration: null
};

export const DEFAULT_EDITOR: Editor = {
  mode: EDITOR_MODES.DRAW_POLYGON,
  features: [],
  selectedFeature: null,
  visible: true
};

/**
 * Default initial `visState`
 * @memberof visStateUpdaters
 * @constant
 * @public
 */
export const INITIAL_VIS_STATE: VisState = {
  // map info
  mapInfo: {
    title: '',
    description: ''
  },
  // layers
  layers: [],
  layerData: [],
  layerToBeMerged: [],
  layerOrder: [],

  // filters
  filters: [],
  filterToBeMerged: [],

  // a collection of multiple dataset
  datasets: {},
  editingDataset: undefined,

  // effects
  effects: [],
  effectOrder: [],

  // annotations
  annotations: [],
  annotationsToBeMerged: [],
  selectedAnnotationId: null,
  isEditingAnnotationText: false,

  interactionConfig: defaultInteractionConfig,
  interactionToBeMerged: {},

  layerBlending: 'normal',
  overlayBlending: 'normal',
  hoverInfo: undefined,
  clicked: undefined,
  mousePos: {},
  maxDefaultTooltips: MAX_DEFAULT_TOOLTIPS,

  // this is used when user split maps
  splitMaps: [
    // this will contain a list of objects to
    // describe the state of layer availability and visibility for each map
    // [
    //   {
    //      layers: {layer_id: true | false}
    //   }
    // ]
  ],
  splitMapsToBeMerged: [],
  isMergingDatasets: {},
  // defaults layer classes
  layerClasses: LayerClasses,

  // default animation
  // time in unix timestamp (milliseconds) (the number of seconds since the Unix Epoch)
  animationConfig: DEFAULT_ANIMATION_CONFIG,

  editor: DEFAULT_EDITOR,

  fileLoading: false,
  fileLoadingProgress: {},
  // for loading datasets
  loadingIndicatorValue: 0,

  loaders: [],
  loadOptions: {},

  // visStateMergers
  mergers: VIS_STATE_MERGERS,

  // kepler schemas
  schema: KeplerGLSchema
};

export const ACTION_TASK_FIT_BOUNDS = Task.fromCallback(
  (_, cb) => { throw new Error("STUB"); },

  'ACTION_TASK_FIT_BOUNDS'
);

export const ACTION_TASK_ADD_NOTIFICATION = Task.fromCallback(
  (_, cb) => { throw new Error("STUB"); },

  'ACTION_TASK_ADD_NOTIFICATION'
);

type UpdateStateWithLayerAndDataType = {
  layers: Layer[];
  layerData: any[];
};

/**
 * Update state with updated layer and layerData
 *
 */
export function updateStateWithLayerAndData<S extends UpdateStateWithLayerAndDataType>(
  state: S,
  {layerData, layer, idx}: {layerData?: any; layer: Layer; idx: number}
): S {
  return {
    ...state,
    layers: state.layers.map((lyr, i) => { throw new Error("STUB"); }),
    layerData: layerData
      ? state.layerData.map((d, i) => { throw new Error("STUB"); })
      : state.layerData
  };
}

export function updateStateOnLayerVisibilityChange<S extends VisState>(state: S, layer: Layer): S {
    throw new Error("STUB");
}

/**
 * Compares two objects (or arrays) and returns a new object with only the
 * properties that have changed between the two objects.
 */
function pickChangedProps<T>(prev: T, next: T): Partial<T> {
    throw new Error("STUB");
}

const VISUAL_CHANNEL_PROP_TYPES = ['field', 'scale', 'domain', 'aggregation'];

/**
 * Apply layer config
 * @memberof visStateUpdaters
 * @returns nextState
 */
// eslint-disable-next-line complexity, max-statements
export function applyLayerConfigUpdater(
  state: VisState,
  action: VisStateActions.ApplyLayerConfigUpdaterAction
): VisState {
    throw new Error("STUB");
}

function updatelayerVisibilty(state: VisState, newLayer: Layer, isVisible?: boolean): VisState {
    throw new Error("STUB");
}

/**
 * Update layer base config: dataId, label, column, isVisible
 * @memberof visStateUpdaters
 * @returns nextState
 */
// eslint-disable-next-line complexity
export function layerConfigChangeUpdater(
  state: VisState,
  action: VisStateActions.LayerConfigChangeUpdaterAction
): VisState {
    throw new Error("STUB");
}

export function layerAnimationChangeUpdater<S extends VisState>(state: S, action): S {
  const {oldLayer, prop, value} = action;
  const idx = state.layers.findIndex(l => { throw new Error("STUB"); });

  const newLayer = oldLayer.updateLayerConfig({
    animation: {
      ...oldLayer.config.animation,
      [prop]: value
    }
  });

  const {layerData, layer} = calculateLayerData(newLayer, state, state.layerData[idx]);

  return updateStateWithLayerAndData(state, {layerData, layer, idx});
}

/**
 * Update layerId, isVisible, splitMapId
 * handles two cases:
 * 1) toggle the visibility of local SplitMap layer (visState.splitMap.layers)
 * 2) toggle the visibility of global layer (visState.layers)

 * @memberof visStateUpdaters
 * @returns nextState
 */
export function layerToggleVisibilityUpdater(
  state: VisState,
  action: VisStateActions.LayerToggleVisibilityUpdaterAction
): VisState {
    throw new Error("STUB");
}

/**
 *
 * @param state
 * @returns index of the filter synced to timeline or -1
 */
function filterSyncedWithTimeline(state: VisState): number {
    throw new Error("STUB");
}

/**
 * Updates isValid flag of a layer.
 * Updates isVisible based on the value of isValid.
 * Triggers update of data for the layer in order to get errors again during next update iteration.
 * @memberof visStateUpdaters
 * @returns nextState
 */
export function layerSetIsValidUpdater(
  state: VisState,
  action: VisStateActions.LayerSetIsValidUpdaterAction
): VisState {
    throw new Error("STUB");
}

function addOrRemoveTextLabels(newFields, textLabel, defaultTextLabel = DEFAULT_TEXT_LABEL) {
    throw new Error("STUB");
}

function updateTextLabelPropAndValue(idx, prop, value, textLabel) {
    throw new Error("STUB");
}

/**
 * Update layer base config: dataId, label, column, isVisible
 * @memberof visStateUpdaters
 * @returns nextState
 */
export function layerTextLabelChangeUpdater(
  state: VisState,
  action: VisStateActions.LayerTextLabelChangeUpdaterAction
): VisState {
    throw new Error("STUB");
}

function validateExistingLayerWithData(dataset, layerClasses, layer, schema) {
    throw new Error("STUB");
}

/**
 * Update layer config dataId
 * @memberof visStateUpdaters
 * @returns nextState
 */
export function layerDataIdChangeUpdater(
  state: VisState,
  action: {
    oldLayer: Layer;
    newConfig: {
      dataId: string;
    };
  }
): VisState {
    throw new Error("STUB");
}

export function setInitialLayerConfig(layer, datasets, layerClasses): Layer {
  let newLayer = layer;
  if (!Object.keys(datasets).length) {
    // no data is loaded
    return layer;
  }
  if (!layer.config.dataId) {
    // set layer dataId
    newLayer = layer.updateLayerConfig({dataId: Object.keys(datasets)[0]});
  }
  const dataset = datasets[newLayer.config.dataId];
  if (!dataset) {
    return layer;
  }

  // find defaut layer props
  const result =
    typeof layerClasses[newLayer.type].findDefaultLayerProps === 'function'
      ? layerClasses[newLayer.type].findDefaultLayerProps(dataset, [])
      : {props: []};

  // an array of possible props, use 1st one
  const props = Array.isArray(result) ? result : result.props || [];

  if (props.length) {
    newLayer = new layerClasses[layer.type]({
      ...props[0],
      label: newLayer.config.label,
      dataId: newLayer.config.dataId,
      isConfigActive: newLayer.config.isConfigActive,
      isVisible: newLayer.config.isVisible
    });
  }
  return typeof newLayer.setInitialLayerConfig === 'function'
    ? newLayer.setInitialLayerConfig(dataset)
    : newLayer;
}
/**
 * Update layer type. Previews layer config will be copied if applicable.
 * @memberof visStateUpdaters
 * @public
 */
export function layerTypeChangeUpdater(
  state: VisState,
  action: VisStateActions.LayerTypeChangeUpdaterAction
): VisState {
  const {oldLayer, newType} = action;
  if (!oldLayer) {
    return state;
  }
  const oldId = oldLayer.id;
  const idx = state.layers.findIndex(l => { throw new Error("STUB"); });

  if (!state.layerClasses[newType]) {
    Console.error(`${newType} is not a valid layer type`);
    return state;
  }
  let newLayer = new state.layerClasses[newType]({
    // keep old layer lable and isConfigActive
    label: oldLayer.config.label,
    isConfigActive: oldLayer.config.isConfigActive,
    dataId: oldLayer.config.dataId
  });

  if (!oldLayer.type) {
    // if setting layer type on an empty layer
    newLayer = setInitialLayerConfig(newLayer, state.datasets, state.layerClasses);
  } else {
    // get a mint layer, with new id and type
    // because deck.gl uses id to match between new and old layer.
    // If type has changed but id is the same, it will break

    const defaultLayerProps =
      typeof state.layerClasses[newType].findDefaultLayerProps === 'function'
        ? state.layerClasses[newType].findDefaultLayerProps(state.datasets[newLayer.config.dataId])
        : null;

    newLayer.assignConfigToLayer(
      oldLayer.config,
      oldLayer.visConfigSettings,
      state.datasets,
      defaultLayerProps
    );
    newLayer.updateLayerDomain(state.datasets);
  }

  const {clicked, hoverInfo} = state;

  let newState = {
    ...state,
    clicked: oldLayer.isLayerHovered(clicked) ? undefined : clicked,
    hoverInfo: oldLayer.isLayerHovered(hoverInfo) ? undefined : hoverInfo
  };

  const {layerData, layer} = calculateLayerData(newLayer, newState);
  newState = updateStateWithLayerAndData(newState, {layerData, layer, idx});

  if (layer.config.animation.enabled || oldLayer.config.animation.enabled) {
    newState = updateAnimationDomain(newState);
  }

  // update splitMap layer id
  if (state.splitMaps.length) {
    newState = {
      ...newState,
      splitMaps: newState.splitMaps.map(settings => {
          throw new Error("STUB");
      })
    };
  }

  // update layerOrder with new id
  newState = {
    ...newState,
    layerOrder: newState.layerOrder.map(layerId =>
      { throw new Error("STUB"); }
    )
  };

  return newState;
}

/**
 * Update layer visual channel
 * @memberof visStateUpdaters
 * @returns {Object} nextState
 * @public
 */
export function layerVisualChannelChangeUpdater(
  state: VisState,
  action: VisStateActions.LayerVisualChannelConfigChangeUpdaterAction
): VisState {
    throw new Error("STUB");
}

/**
 * Update layer `visConfig`
 * @memberof visStateUpdaters
 * @public
 */
export function layerVisConfigChangeUpdater(
  state: VisState,
  action: VisStateActions.LayerVisConfigChangeUpdaterAction
): VisState {
  const {oldLayer} = action;
  const idx = state.layers.findIndex(l => { throw new Error("STUB"); });
  const props = Object.keys(action.newVisConfig);

  const newVisConfig = {
    ...oldLayer.config.visConfig,
    ...action.newVisConfig
  };

  const newLayer = oldLayer.updateLayerConfig({visConfig: newVisConfig});

  if (newLayer.shouldCalculateLayerData(props)) {
    const oldLayerData = state.layerData[idx];
    const {layerData, layer} = calculateLayerData(newLayer, state, oldLayerData);
    return updateStateWithLayerAndData(state, {layerData, layer, idx});
  }

  return updateStateWithLayerAndData(state, {layer: newLayer, idx});
}

/**
 * Reset animation config current time to a specified value
 * @memberof visStateUpdaters
 * @public
 *
 */
export const setLayerAnimationTimeUpdater = <S extends VisState>(
  state: S,
  {value}: VisStateActions.SetLayerAnimationTimeUpdaterAction
): S => {
  const currentTime = Array.isArray(value) ? value[0] : value;
  const nextState = {
    ...state,
    animationConfig: {
      ...state.animationConfig,
      currentTime
    }
  };
  // update animation config for each layer
  return state.layers.reduce((accu, l) => {
      throw new Error("STUB");
  }, nextState);
};

/**
 * Update filter property
 * @memberof visStateUpdaters
 * @public
 */
export function setFilterAnimationTimeUpdater(
  state: VisState,
  action: VisStateActions.SetFilterAnimationTimeUpdaterAction
): VisState {
    throw new Error("STUB");
}

/**
 * Update filter animation window
 * @memberof visStateUpdaters
 * @public
 */
export function setFilterAnimationWindowUpdater<S extends VisState>(
  state: S,
  {id, animationWindow}: VisStateActions.SetFilterAnimationWindowUpdaterAction
): S {
    throw new Error("STUB");
}

export function applyFilterConfigUpdater(
  state: VisState,
  action: VisStateActions.ApplyFilterConfigUpdaterAction
): VisState {
    throw new Error("STUB");
}

/**
 * Update filter property
 * @memberof visStateUpdaters
 * @public
 */
export function setFilterUpdater<S extends VisState>(
  state: S,
  action: VisStateActions.SetFilterUpdaterAction
): S {
  const {idx, valueIndex = 0} = action;
  const oldFilter = state.filters[idx];
  if (!oldFilter) {
    Console.error(`filters.${idx} is undefined`);
    return state;
  }
  if (
    Array.isArray(action.prop) &&
    (!Array.isArray(action.value) || action.prop.length !== action.value.length)
  ) {
    Console.error('Expecting value to be an array of the same length, since prop is an array');
    return state;
  }
  // convert prop and value to array
  const props = toArray(action.prop);
  const values = Array.isArray(action.prop) ? toArray(action.value) : [action.value];

  let newFilter = oldFilter;
  let newState = state;

  let datasetIdsToFilter: string[] = [];
  for (let i = 0; i < props.length; i++) {
    const prop = props[i];
    const value = values[i];
    // We currently do not support passing in name as an array into _updateFilterProp, so we call it multiple times with each name
    // See the comment in there as to what should be addressed
    let res;
    if (prop === 'name' && Array.isArray(value)) {
      // eslint-disable-next-line no-loop-func
      res = value.reduce((accu, v) => {
          throw new Error("STUB");
      }, newState);
    } else {
      res = _updateFilterProp(newState, newFilter, prop, value, valueIndex);
    }
    newFilter = res.filter;
    newState = res.state;
    datasetIdsToFilter = datasetIdsToFilter.concat(res.datasetIdsToFilter);
  }

  const enlargedFilter = state.filters.find(f => { throw new Error("STUB"); });

  if (enlargedFilter && enlargedFilter.id !== newFilter.id) {
    // there should be only one enlarged filter
    newFilter.view = FILTER_VIEW_TYPES.side;
  }

  // save new filters to newState
  newState = set(['filters', idx], newFilter, newState);

  // filter data
  const filteredDatasets = applyFiltersToDatasets(
    uniq(datasetIdsToFilter),
    newState.datasets,
    newState.filters,
    newState.layers
  );

  newState = set(['datasets'], filteredDatasets, newState);

  // need to update filterPlot after filter Dataset for plot to update on filtered result
  const filterWithPLot = updateFilterPlot(newState.datasets, newState.filters[idx]);

  newState = set(['filters', idx], filterWithPLot, newState);

  // dataId is an array
  // pass only the dataset we need to update
  newState = updateAllLayerDomainData(newState, datasetIdsToFilter, newFilter);

  // If time range filter value was updated, adjust animation config
  if (newFilter.type === FILTER_TYPES.timeRange && props.includes('value')) {
    newState = adjustAnimationConfigWithFilter(newState, action.idx);
  }

  return newState;
}

function _updateFilterDataIdAtValueIndex(filter, valueIndex, value, datasets) {
  let newFilter = filter;
  if (filter.dataId[valueIndex]) {
    // if dataId already exist
    newFilter = _removeFilterDataIdAtValueIndex(filter, valueIndex, datasets);
  }
  if (value) {
    const nextValue = newFilter.dataId.slice();
    nextValue[valueIndex] = value;
    newFilter = set(['dataId'], nextValue, newFilter);
  }
  return newFilter;
}

function _removeFilterDataIdAtValueIndex(filter, valueIndex, datasets) {
  const dataId = filter.dataId[valueIndex];

  if (filter.dataId.length === 1 && valueIndex === 0) {
    // if remove the only dataId, create an empty filter instead;
    return getDefaultFilter({id: filter.id});
  }

  if (dataId) {
    filter = removeFilterPlot(filter, dataId);
  }

  for (const prop of ['dataId', 'name', 'fieldIdx', 'gpuChannel']) {
    if (Array.isArray(filter[prop])) {
      const nextVal = filter[prop].slice();
      nextVal.splice(valueIndex, 1);
      filter = set([prop], nextVal, filter);
    }
  }

  // mergeFieldDomain for the remaining fields
  const domainSteps = mergeFilterDomain(filter, datasets);

  const nextFilter = {
    ...filter,
    // value: nextValue,
    ...(domainSteps ? {domain: domainSteps?.domain, step: domainSteps?.step} : {})
  };

  const nextValue = adjustValueToFilterDomain(nextFilter.value, nextFilter);
  return {
    ...nextFilter,
    value: nextValue
  };
}

/** *
 * Updates a single property of a filter
 */
function _updateFilterProp(state, filter, prop, value, valueIndex, datasetIds?) {
  let datasetIdsToFilter: string[] = [];
  switch (prop) {
    // TODO: Next PR for UI if we update filterDataId, we need to consider two cases:
    // 1. dataId is empty: create a default filter
    // 2. Add a new dataset id
    case FILTER_UPDATER_PROPS.dataId: {
      const oldDataId = [...filter.dataId];
      filter = _updateFilterDataIdAtValueIndex(filter, valueIndex, value, state.datasets);
      datasetIdsToFilter = uniq([...oldDataId, ...filter.dataId]);
      break;
    }
    case FILTER_UPDATER_PROPS.name: {
      // we are supporting the current functionality
      // TODO: Next PR for UI filter name will only update filter name but it won't have side effects
      // we are gonna use pair of datasets and fieldIdx to update the filter
      const datasetId = filter.dataId[valueIndex];
      const {filter: updatedFilter, dataset: newDataset} = applyFilterFieldName(
        filter,
        state.datasets,
        datasetId,
        value,
        valueIndex,
        {mergeDomain: valueIndex > 0}
      );
      if (updatedFilter) {
        filter = updatedFilter;
        if (filter.gpu) {
          filter = setFilterGpuMode(filter, state.filters);
          filter = assignGpuChannel(filter, state.filters);
        }
        state = set(['datasets', datasetId], newDataset, state);
        // remove filter Plot at datasetId, so it will be recalculated
        filter = removeFilterPlot(filter, datasetId);

        datasetIdsToFilter = updatedFilter.dataId;
      }
      // only filter the current dataset
      break;
    }

    case FILTER_UPDATER_PROPS.layerId: {
      // We need to update only datasetId/s if we have added/removed layers
      // - check for layerId changes (XOR works because of string values)
      // if no differences between layerIds, don't do any filtering
      // @ts-ignore
      const layerIdDifference = xor(value, filter.layerId);

      const layerDataIds = uniq<string>(
        layerIdDifference
          .map(lid =>
            { throw new Error("STUB"); }
          )
          .filter(d => { throw new Error("STUB"); }) as string[]
      );

      // only filter datasetsIds
      datasetIdsToFilter = layerDataIds;

      // Update newFilter dataIds
      const newDataIds = uniq<string>(
        value
          ?.map(lid =>
            { throw new Error("STUB"); }
          )
          .filter(d => { throw new Error("STUB"); }) as string[]
      );

      filter = {
        ...filter,
        layerId: value,
        dataId: newDataIds
      };
      break;
    }

    default:
      filter = set([prop], value, filter);
      datasetIdsToFilter = [...filter.dataId];
      break;
  }

  return {filter, datasetIds, datasetIdsToFilter, state};
}
/* eslint-enable max-statements */

/**
 * Set the property of a filter plot
 * @memberof visStateUpdaters
 * @public
 */
export const setFilterPlotUpdater = (
  state: VisState,
  {idx, newProp}: VisStateActions.SetFilterPlotUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Add a new filter
 * @memberof visStateUpdaters
 * @public
 */
export const addFilterUpdater = (
  state: VisState,
  action: VisStateActions.AddFilterUpdaterAction
): VisState =>
  !action.dataId
    ? state
    : {
        ...state,
        filters: [...state.filters, getDefaultFilter({dataId: action.dataId, id: action.id})]
      };

/**
 * Create or update a filter
 * @memberof visStateUpdaters
 * @public
 */
export const createOrUpdateFilterUpdater = (
  state: VisState,
  action: VisStateActions.CreateOrUpdateFilterUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Set layer color palette ui state
 * @memberof visStateUpdaters
 */
export const layerColorUIChangeUpdater = (
  state: VisState,
  {oldLayer, prop, newConfig}: VisStateActions.LayerColorUIChangeUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Start and end filter animation
 * @memberof visStateUpdaters
 * @public
 */
export const toggleFilterAnimationUpdater = (
  state: VisState,
  action: VisStateActions.ToggleFilterAnimationUpdaterAction
): VisState => { throw new Error("STUB"); };

export function isFilterAnimationConfig(config: AnimationConfig | FilterAnimationConfig): boolean {
    throw new Error("STUB");
}

export function setAnimationConfigUpdater(
  state: VisState,
  action: VisStateActions.SetAnimationConfigUpdaterAction
): VisState {
    throw new Error("STUB");
}

/**
 * @memberof visStateUpdaters
 * @public
 */
export const toggleLayerAnimationUpdater = (
  state: VisState,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  action: VisStateActions.ToggleLayerAnimationUpdaterAction
): VisState => { throw new Error("STUB"); };

/**
 * Hide and show layer animation control
 * @memberof visStateUpdaters
 * @public
 */
export const toggleLayerAnimationControlUpdater = (state: VisState): VisState => { throw new Error("STUB"); };

/**
 * Change filter animation speed
 * @memberof visStateUpdaters
 * @public
 */
export const updateFilterAnimationSpeedUpdater = (
  state: VisState,
  action: VisStateActions.UpdateFilterAnimationSpeedUpdaterAction
): VisState => { throw new Error("STUB"); };

/**
 * Update animation speed with the vertical speed slider
 * @memberof visStateUpdaters
 * @public
 *
 */
export const updateLayerAnimationSpeedUpdater = (
  state: VisState,
  {speed}: VisStateActions.UpdateLayerAnimationSpeedUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Show larger time filter at bottom for time playback (apply to time filter only)
 * @memberof visStateUpdaters
 * @public
 */
export const setFilterViewUpdater = (
  state: VisState,
  action: VisStateActions.SetFilterViewUpdaterAction
) => {
    throw new Error("STUB");
};

/**
 * Toggles filter feature visibility
 * @memberof visStateUpdaters
 */
export const toggleFilterFeatureUpdater = (
  state: VisState,
  action: VisStateActions.ToggleFilterFeatureUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Remove a filter
 * @memberof visStateUpdaters
 * @public
 */
export const removeFilterUpdater = (
  state: VisState,
  action: VisStateActions.RemoveFilterUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Add a new layer
 * @memberof visStateUpdaters
 * @public
 */
export const addLayerUpdater = (
  state: VisState,
  action: VisStateActions.AddLayerUpdaterAction
): VisState => {
  let newLayer;
  let newLayerData;
  if (action.config) {
    newLayer = createLayerFromConfig(state, action.config);
    if (!newLayer) {
      Console.warn(
        'Failed to create layer from config, it usually means the config is not be in correct format',
        action.config
      );
      return state;
    }

    const result = calculateLayerData(newLayer, state);
    newLayer = result.layer;
    newLayerData = result.layerData;
  } else {
    // create an empty layer with a specific dataset or a default one
    const defaultDataset = action.datasetId ?? Object.keys(state.datasets)[0];
    newLayer = new Layer({
      isVisible: true,
      isConfigActive: true,
      dataId: defaultDataset
    });
    newLayerData = {};
  }

  let newState = {
    ...state,
    layers: [...state.layers, newLayer],
    layerData: [...state.layerData, newLayerData],
    // add new layer at the top
    layerOrder: [newLayer.id, ...state.layerOrder],
    splitMaps: addNewLayersToSplitMap(state.splitMaps, newLayer)
  };

  if (newLayer.config.animation.enabled) {
    newState = updateAnimationDomain(newState);
  }

  return newState;
};

/**
 * remove layer
 * @memberof visStateUpdaters
 * @public
 */
export function removeLayerUpdater<T extends VisState>(
  state: T,
  {id}: VisStateActions.RemoveLayerUpdaterAction
): T {
    throw new Error("STUB");
}

/**
 * Reorder layer
 * @memberof visStateUpdaters
 * @public
 */
export const reorderLayerUpdater = (
  state: VisState,
  {order}: VisStateActions.ReorderLayerUpdaterAction
): VisState => ({
  ...state,
  layerOrder: order
});

/**
 * duplicate layer
 * @memberof visStateUpdaters
 * @public
 */
export const duplicateLayerUpdater = (
  state: VisState,
  {id}: VisStateActions.DuplicateLayerUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Add a new effect
 * @memberof visStateUpdaters
 * @public
 */
export const addEffectUpdater = (
  state: VisState,
  action: VisStateActions.AddEffectUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * remove effect
 * @memberof visStateUpdaters
 * @public
 */
export const removeEffectUpdater = (
  state: VisState,
  {id}: VisStateActions.RemoveEffectUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Reorder effect
 * @memberof visStateUpdaters
 * @public
 */
export const reorderEffectUpdater = (
  state: VisState,
  {order}: VisStateActions.ReorderEffectUpdaterAction
): VisState => { throw new Error("STUB"); };

/**
 * Update effect
 * @memberof visStateUpdaters
 * @public
 */
export const updateEffectUpdater = (
  state: VisState,
  {id, props}: VisStateActions.UpdateEffectUpdaterAction
): VisState => {
    throw new Error("STUB");
};

// ANNOTATION UPDATERS

function makeNewAnnotation(config?: AnnotationPropsPartial): Annotation {
  const kind = config?.kind ?? INITIAL_ANNOTATION_KIND;
  const base = {
    id: config?.id ?? generateHashId(6),
    kind,
    isVisible: config?.isVisible ?? true,
    autoSize: config?.autoSize ?? true,
    autoSizeY: config?.autoSizeY ?? true,
    anchorPoint: config?.anchorPoint ?? ([0, 0] as [number, number]),
    label: config?.label ?? 'New Annotation',
    lineColor: config?.lineColor ?? INITIAL_ANNOTATION_LINE_COLOR,
    lineWidth: config?.lineWidth ?? INITIAL_ANNOTATION_LINE_WIDTH,
    textWidth: config?.textWidth ?? INITIAL_ANNOTATION_TEXT_WIDTH,
    textHeight: config?.textHeight ?? INITIAL_ANNOTATION_TEXT_HEIGHT,
    textVerticalAlign: config?.textVerticalAlign ?? ('bottom' as const),
    mapIndex: config?.mapIndex
  };

  switch (kind) {
    case AnnotationKind.POINT:
      return {
        ...base,
        kind: AnnotationKind.POINT,
        armLength: (config as any)?.armLength ?? INITIAL_ANNOTATION_ARM_LENGTH,
        angle: (config as any)?.angle ?? INITIAL_ANNOTATION_ANGLE
      };
    case AnnotationKind.ARROW:
      return {
        ...base,
        kind: AnnotationKind.ARROW,
        armLength: (config as any)?.armLength ?? INITIAL_ANNOTATION_ARM_LENGTH,
        angle: (config as any)?.angle ?? INITIAL_ANNOTATION_ANGLE
      };
    case AnnotationKind.CIRCLE:
      return {
        ...base,
        kind: AnnotationKind.CIRCLE,
        armLength: (config as any)?.armLength ?? INITIAL_ANNOTATION_ARM_LENGTH,
        angle: (config as any)?.angle ?? INITIAL_ANNOTATION_ANGLE,
        radiusInMeters: (config as any)?.radiusInMeters ?? 1000
      };
    case AnnotationKind.TEXT:
    default:
      return {
        ...base,
        kind: AnnotationKind.TEXT
      };
  }
}

/**
 * Add a new annotation
 * @memberof visStateUpdaters
 * @public
 */
export const addAnnotationUpdater = (
  state: VisState,
  action: VisStateActions.AddAnnotationUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Remove an annotation
 * @memberof visStateUpdaters
 * @public
 */
export const removeAnnotationUpdater = (
  state: VisState,
  {id}: VisStateActions.RemoveAnnotationUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Update an annotation
 * @memberof visStateUpdaters
 * @public
 */
export const updateAnnotationUpdater = (
  state: VisState,
  {id, config}: VisStateActions.UpdateAnnotationUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Duplicate an annotation
 * @memberof visStateUpdaters
 * @public
 */
export const duplicateAnnotationUpdater = (
  state: VisState,
  {id}: VisStateActions.DuplicateAnnotationUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Set selected annotation
 * @memberof visStateUpdaters
 * @public
 */
export const setSelectedAnnotationUpdater = (
  state: VisState,
  {id, isEditingText}: VisStateActions.SetSelectedAnnotationUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Remove a dataset and all layers, filters, tooltip configs that based on it
 * @memberof visStateUpdaters
 * @public
 */
export function removeDatasetUpdater<T extends VisState>(
  state: T,
  action: VisStateActions.RemoveDatasetUpdaterAction
): T {
    throw new Error("STUB");
}

function removeDatasetFromInteractionConfig(state, {dataId}) {
    throw new Error("STUB");
}
/**
 * update layer blending mode
 * @memberof visStateUpdaters
 * @public
 */
export const updateLayerBlendingUpdater = (
  state: VisState,
  action: VisStateActions.UpdateLayerBlendingUpdaterAction
): VisState => { throw new Error("STUB"); };

/**
 * update overlay blending mode
 * @memberof visStateUpdaters
 * @public
 */
export const updateOverlayBlendingUpdater = (
  state: VisState,
  action: VisStateActions.UpdateOverlayBlendingUpdaterAction
): VisState => { throw new Error("STUB"); };

/**
 * Display dataset table in a modal
 * @memberof visStateUpdaters
 * @public
 */
export const showDatasetTableUpdater = (
  state: VisState,
  action: VisStateActions.ShowDatasetTableUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Add custom color for datasets and layers
 * @memberof visStateUpdaters
 * @public
 */
export const updateTableColorUpdater = (
  state: VisState,
  action: VisStateActions.UpdateDatasetColorUpdater
): VisState => {
    throw new Error("STUB");
};

/**
 * reset visState to initial State
 * @memberof visStateUpdaters
 * @public
 */
export const resetMapConfigUpdater = (state: VisState): VisState => ({
  ...INITIAL_VIS_STATE,
  ...state.initialState,
  initialState: state.initialState
});

/**
 * Propagate `visState` reducer with a new configuration. Current config will be override.
 * @memberof visStateUpdaters
 * @public
 */
export const receiveMapConfigUpdater = (
  state: VisState,
  {
    payload: {config = {}, options = {}}
  }: {
    type?: typeof ActionTypes.RECEIVE_MAP_CONFIG;
    payload: ReceiveMapConfigPayload;
  }
): VisState => {
  if (!config.visState) {
    return state;
  }

  const {keepExistingConfig} = options;

  // reset config if keepExistingConfig is falsy
  let mergedState = !keepExistingConfig ? resetMapConfigUpdater(state) : state;
  for (const merger of state.mergers) {
    if (isValidMerger(merger) && hasPropsToMerge(config.visState, merger.prop)) {
      mergedState = merger.merge(
        mergedState,
        getPropValueToMerger(config.visState, merger.prop, merger.toMergeProp),
        // fromConfig
        true
      );
    }
  }

  return mergedState;
};

/**
 * Trigger layer hover event with hovered object
 * @memberof visStateUpdaters
 * @public
 */
export const layerHoverUpdater = (
  state: VisState,
  action: VisStateActions.OnLayerHoverUpdaterAction
): VisState => { throw new Error("STUB"); };

/* eslint-enable max-statements */

/**
 * Update `interactionConfig`
 * @memberof visStateUpdaters
 * @public
 */
export function interactionConfigChangeUpdater(
  state: VisState,
  action: VisStateActions.InteractionConfigChangeUpdaterAction
): VisState {
    throw new Error("STUB");
}

/**
 * Trigger layer click event with clicked object
 * @memberof visStateUpdaters
 * @public
 */
export const layerClickUpdater = (
  state: VisState,
  action: VisStateActions.OnLayerClickUpdaterAction
): VisState => { throw new Error("STUB"); };

/**
 * Trigger map click event, unselect clicked object
 * @memberof visStateUpdaters
 * @public
 */
export const mapClickUpdater = (
  state: VisState,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  action: VisStateActions.OnMapClickUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Trigger map move event
 * @memberof visStateUpdaters
 * @public
 */
export const mouseMoveUpdater = (
  state: VisState,
  {evt}: VisStateActions.OnMouseMoveUpdaterAction
): VisState => {
    throw new Error("STUB");
};
/**
 * Toggle visibility of a layer for a split map
 * @memberof visStateUpdaters
 * @public
 */
export const toggleSplitMapUpdater = (
  state: VisState,
  action: MapStateActions.ToggleSplitMapUpdaterAction
): VisState =>
  { throw new Error("STUB"); };

/**
 * Toggle visibility of a layer in a split map
 * @memberof visStateUpdaters
 * @public
 */
export const toggleLayerForMapUpdater = (
  state: VisState,
  {mapIndex, layerId}: VisStateActions.ToggleLayerForMapUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Add new dataset to `visState`, with option to load a map config along with the datasets
 * @memberof visStateUpdaters
 * @public
 */
// eslint-disable-next-line complexity
export const updateVisDataUpdater = (
  state: VisState,
  action: VisStateActions.UpdateVisDataUpdaterAction
): VisState => {
    throw new Error("STUB");
};

export const createNewDatasetSuccessUpdater = (
  state: VisState,
  action: PayloadAction<CreateNewDatasetSuccessPayload>
): VisState => {
    throw new Error("STUB");
};

/**
 * Add new dataset to `visState`, with option to load a map config along with the datasets
 */
export function applyMergersUpdater(
  state: VisState,
  action: {
    mergers: Merger<any>[];
    postMergerPayload: PostMergerPayload;
  }
): VisState {
  const {mergers, postMergerPayload} = action;

  // merge state with config to be merged
  const mergeStateResult = mergeStateFromMergers(
    state,
    {
      ...INITIAL_VIS_STATE,
      ...state.initialState
    },
    mergers,
    // newDataIds,
    postMergerPayload
  );

  // if all merged, kickup post merge process
  // if not wait
  return mergeStateResult.allMerged
    ? postMergeUpdater(mergeStateResult.mergedState, postMergerPayload)
    : mergeStateResult.mergedState;
}

/** Reads `options.layerVisConfig` from add-data-to-map (see `AddDataToMapOptions`). */
function layerVisConfigFromAddDataOptions(
  options: PostMergerPayload['options'] | undefined
): Partial<LayerVisConfig> | undefined {
  if (!options || !('layerVisConfig' in options)) {
    return undefined;
  }
  const patch = (options as {layerVisConfig?: unknown}).layerVisConfig;
  if (patch == null || typeof patch !== 'object' || Array.isArray(patch)) {
    return undefined;
  }
  return patch as Partial<LayerVisConfig>;
}

/**
 * Add new dataset to `visState`, with option to load a map config along with the datasets
 */
function postMergeUpdater(mergedState: VisState, postMergerPayload: PostMergerPayload): VisState {
  const {newDataIds, options, layerMergers} = postMergerPayload;
  const newFilters = mergedState.filters.filter(f =>
    { throw new Error("STUB"); }
  );
  const datasetFiltered: string[] = uniq(
    newFilters.reduce((accu, f) => { throw new Error("STUB"); }, [] as string[])
  );
  const dataEmpty = newDataIds.length < 1;

  let newLayers = !dataEmpty
    ? mergedState.layers.filter(l => { throw new Error("STUB"); })
    : [];

  const newDataEntries = newDataIds.reduce(
    (accu, id) => { throw new Error("STUB"); },
    {}
  );

  if (!newLayers.length && (options || {}).autoCreateLayers !== false) {
    // no layer merged, find defaults
    const result = addDefaultLayers(mergedState, newDataEntries);
    mergedState = result.state;
    newLayers = result.newLayers;
  }

  if (mergedState.splitMaps.length) {
    // if map is split, add new layers to splitMaps
    newLayers = mergedState.layers.filter(
      l => { throw new Error("STUB"); }
    );
    mergedState = {
      ...mergedState,
      splitMaps: addNewLayersToSplitMap(mergedState.splitMaps, newLayers)
    };
  }

  mergedState = mergeLayerVisConfigForNewDatasets(
    mergedState,
    layerVisConfigFromAddDataOptions(options),
    newDataIds
  );

  // if no tooltips merged add default tooltips
  newDataIds.forEach(dataId => {
      throw new Error("STUB");
  });

  const updatedDatasets = dataEmpty
    ? Object.keys(mergedState.datasets)
    : uniq(Object.keys(newDataEntries).concat(datasetFiltered));

  let updatedState = updateAllLayerDomainData(mergedState, updatedDatasets, undefined);

  // register layer animation domain,
  // need to be called after layer data is calculated
  updatedState = updateAnimationDomain(updatedState);

  // try to process layerMergers after dataset+datasetMergers
  updatedState =
    layerMergers && layerMergers.length > 0
      ? applyMergersUpdater(updatedState, {
          mergers: layerMergers,
          postMergerPayload: {...postMergerPayload, layerMergers: []}
        })
      : updatedState;

  // center the map once the dataset is created
  if (newLayers.length && (options || {}).centerMap) {
    const bounds = findMapBounds(newLayers);
    if (bounds) {
      const fitBoundsTask = ACTION_TASK_FIT_BOUNDS().map(() => {
          throw new Error("STUB");
      });
      updatedState = withTask(updatedState, fitBoundsTask);
    }
  }

  // need to center map here if we have new layers
  return updatedState;
}

/**
 * Rename an existing dataset in `visState`
 * @memberof visStateUpdaters
 * @public
 */
export function renameDatasetUpdater(
  state: VisState,
  action: VisStateActions.RenameDatasetUpdaterAction
): VisState {
    throw new Error("STUB");
}

const ALLOWED_UPDATE_DATASET_PROPS = ['label', 'color', 'metadata'];

/**
 * Validates properties before updating the dataset.
 * Makes sure each property is in the allowed list
 * Makes sure color value is RGB
 * Performs deep merge when updating metadata
 */
const validateDatasetUpdateProps = (props, dataset) => {
  const validatedProps = Object.entries(props).reduce((acc, entry) => {
      throw new Error("STUB");
  }, {});

  return validatedProps;
};

/**
 * Update Dataset props (label, color, meta). Do not use to update data or any related properties
 * @memberof visStateUpdaters
 * @public
 */
export function updateDatasetPropsUpdater(
  state: VisState,
  action: VisStateActions.UpdateDatasetPropsUpdaterAction
): VisState {
  const {dataId, props} = action;
  const {datasets} = state;
  const existing = datasets[dataId];

  if (existing) {
    const validatedProps = validateDatasetUpdateProps(props, existing);
    //  validate props: just color for now
    //  we only allow label, color and meta to be updated
    // const newTable = copyTableAndUpdate(existing, validatedProps);
    return {
      ...state,
      datasets: {
        ...datasets,
        [dataId]: copyTableAndUpdate(existing, validatedProps)
      }
    };
  }

  return state;
}

/**
 * When a user clicks on the specific map closing icon
 * the application will close the selected map
 * and will merge the remaining one with the global state
 * TODO: i think in the future this action should be called merge map layers with global settings
 * @param {Object} state `visState`
 * @param {Object} action action
 * @returns {Object} nextState
 */
export function closeSpecificMapAtIndex<S extends VisState>(
  state: S,
  action: MapStateActions.ToggleSplitMapUpdaterAction
): S {
  // retrieve layers meta data from the remaining map that we need to keep
  const indexToRetrieve = 1 - action.payload;
  const mapLayers = state.splitMaps[indexToRetrieve]?.layers;
  const {layers} = state;

  // update layer visibility
  const newLayers = layers.map(layer =>
    { throw new Error("STUB"); }
  );

  // delete map
  return {
    ...state,
    layers: newLayers,
    splitMaps: []
  };
}

/**
 * Trigger file loading dispatch `addDataToMap` if succeed, or `loadFilesErr` if failed
 * @memberof visStateUpdaters
 * @public
 */
export const loadFilesUpdater = (
  state: VisState,
  action: VisStateActions.LoadFilesUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Sucessfully loaded one file, move on to the next one
 * @memberof visStateUpdaters
 * @public
 */
export function loadFileStepSuccessUpdater(
  state: VisState,
  action: VisStateActions.LoadFileStepSuccessAction
): VisState {
    throw new Error("STUB");
}

// withTask<T>(state: T, task: any): T

/**
 *
 * @memberof visStateUpdaters
 * @public
 */
export function loadNextFileUpdater(state: VisState): VisState {
  if (!state.fileLoading) {
    return state;
  }
  const {filesToLoad} = state.fileLoading;
  const [file, ...remainingFilesToLoad] = filesToLoad;

  // save filesToLoad to state
  const nextState = pick_('fileLoading')(merge_({filesToLoad: remainingFilesToLoad}))(state);

  const stateWithProgress = updateFileLoadingProgressUpdater(nextState, {
    fileName: file.name,
    progress: {percent: 0, message: 'loading...'}
  });

  const {loaders, loadOptions} = state;
  return withTask(
    stateWithProgress,
    makeLoadFileTask(
      file,
      nextState.fileLoading && nextState.fileLoading.fileCache,
      loaders,
      loadOptions
    )
  );
}

export function makeLoadFileTask(file, fileCache, loaders: Loader[] = [], loadOptions = {}) {
  return LOAD_FILE_TASK({file, fileCache, loaders, loadOptions}).bimap(
    // prettier ignore
    // success
    gen =>
      { throw new Error("STUB"); },

    // error
    err => { throw new Error("STUB"); }
  );
}

/**
 *
 * @memberof visStateUpdaters
 * @public
 */
export function processFileContentUpdater(
  state: VisState,
  action: VisStateActions.ProcessFileContentUpdaterAction
): VisState {
    throw new Error("STUB");
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function parseProgress(prevProgress = {}, progress) {
  // This happens when receiving query metadata or other cases we don't
  // have an update for the user.
  if (!progress || !progress.percent) {
    return {};
  }

  return {
    percent: progress.percent
  };
}

/**
 * gets called with payload = AsyncGenerator<???>
 * @memberof visStateUpdaters
 * @public
 */
export const nextFileBatchUpdater = (
  state: VisState,
  {
    payload: {gen, fileName, progress, accumulated, onFinish}
  }: VisStateActions.NextFileBatchUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Trigger loading file error
 * @memberof visStateUpdaters
 * @public
 */
export const loadFilesErrUpdater = (
  state: VisState,
  {error, fileName}: VisStateActions.LoadFilesErrUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * When select dataset for export, apply cpu filter to selected dataset
 * @memberof visStateUpdaters
 * @public
 */
export const applyCPUFilterUpdater = (
  state: VisState,
  {dataId}: VisStateActions.ApplyCPUFilterUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * User input to update the info of the map
 * @memberof visStateUpdaters
 * @public
 */
export const setMapInfoUpdater = (
  state: VisState,
  action: VisStateActions.SetMapInfoUpdaterAction
): VisState => { throw new Error("STUB"); };
/**
 * Helper function to update All layer domain and layer data of state
 */
export function addDefaultLayers(
  state: VisState,
  datasets: Datasets
): {state: VisState; newLayers: Layer[]} {
  const empty: Layer[] = [];
  const defaultLayers = Object.values(datasets).reduce((accu: Layer[], dataset) => {
      throw new Error("STUB");
  }, empty);

  return {
    state: {
      ...state,
      layers: [...state.layers, ...defaultLayers],
      layerOrder: [
        // put new layers on top of old ones in reverse
        ...getLayerOrderFromLayers(defaultLayers),
        ...state.layerOrder
      ]
    },
    newLayers: defaultLayers
  };
}

/**
 * helper function to find default tooltips
 * @param {Object} state
 * @param {Object} dataset
 * @returns {Object} nextState
 */
export function addDefaultTooltips(state, dataset) {
  const tooltipFields = findFieldsToShow({
    ...dataset,
    maxDefaultTooltips: state.maxDefaultTooltips
  });
  const merged = {
    ...state.interactionConfig.tooltip.config.fieldsToShow,
    ...tooltipFields
  };

  return set(['interactionConfig', 'tooltip', 'config', 'fieldsToShow'], merged, state);
}

export function initialFileLoadingProgress(file, index) {
  const fileName = file.name || `Untitled File ${index}`;
  return {
    [fileName]: {
      // percent of current file
      percent: 0,
      message: '',
      fileName,
      error: null
    }
  };
}

export function updateFileLoadingProgressUpdater(state, {fileName, progress}) {
  // @ts-expect-error
  return pick_('fileLoadingProgress')(pick_(fileName)(merge_(progress)))(state);
}
/**
 * Helper function to update layer domains for an array of datasets
 */
export function updateAllLayerDomainData<S extends VisState>(
  state: S,
  dataId: string | string[],
  updatedFilter?: Filter
): S {
  const dataIds = typeof dataId === 'string' ? [dataId] : dataId;
  const newLayers: Layer[] = [];
  const newLayerData: any[] = [];

  state.layers.forEach((oldLayer, i) => {
      throw new Error("STUB");
  });

  const newState = {
    ...state,
    layers: newLayers,
    layerData: newLayerData
  };

  return newState;
}

export function updateAnimationDomain<S extends VisState>(state: S): S {
  // merge all animatable layer domain and update global config
  const animatableLayers = getAnimatableVisibleLayers(state.layers);

  if (!animatableLayers.length) {
    return {
      ...state,
      animationConfig: {
        ...state.animationConfig,
        domain: null,
        isAnimating: false,
        timeSteps: null,
        defaultTimeFormat: null
      }
    };
  }

  const layerDomains = animatableLayers.map(l => { throw new Error("STUB"); });
  // @ts-ignore
  const mergedDomain = mergeTimeDomains(layerDomains);
  const defaultTimeFormat = getTimeWidgetTitleFormatter(mergedDomain);

  // merge timeSteps
  let mergedTimeSteps: number[] | null = uniq<number>(
    animatableLayers.reduce((accu, layer) => {
        throw new Error("STUB");
    }, [])
  ).sort();

  mergedTimeSteps = mergedTimeSteps.length ? mergedTimeSteps : null;

  // TODO: better handling of duration calculation
  const duration = mergedTimeSteps
    ? (BASE_SPEED * (1000 / FPS)) / mergedTimeSteps.length / (state.animationConfig.speed || 1)
    : null;

  const nextState = {
    ...state,
    animationConfig: {
      ...state.animationConfig,
      domain: mergedDomain,
      defaultTimeFormat,
      duration,
      timeSteps: mergedTimeSteps
    }
  };

  // reset currentTime based on new domain
  const syncedFilter = state.filters?.find(f => { throw new Error("STUB"); }) as
    | TimeRangeFilter
    | undefined;

  // if synced filter exist wee need to merge animationConfig and filter domains
  // and validate the current time against the new merged domain
  const newAnimationDomain = syncedFilter
    ? mergeTimeDomains([mergedDomain, syncedFilter.domain])
    : mergedDomain;
  const currentTime = isInRange(state.animationConfig.currentTime, newAnimationDomain)
    ? state.animationConfig.currentTime
    : newAnimationDomain[0];

  if (currentTime !== state.animationConfig.currentTime) {
    // if currentTime changed, need to call animationTimeUpdater to re call formatLayerData
    return setLayerAnimationTimeUpdater(nextState, {value: currentTime});
  }

  return nextState;
}

/**
 * Update the status of the editor
 * @memberof visStateUpdaters
 */
export const setEditorModeUpdater = (
  state: VisState,
  {mode}: VisStateActions.SetEditorModeUpdaterAction
): VisState => { throw new Error("STUB"); };

// const featureToFilterValue = (feature) => ({...feature, id: feature.id});
/**
 * Update editor features
 * @memberof visStateUpdaters
 */
export function setFeaturesUpdater(
  state: VisState,
  {features = []}: VisStateActions.SetFeaturesUpdaterAction
): VisState {
    throw new Error("STUB");
}

/**
 * Set the current selected feature
 * @memberof uiStateUpdaters
 */
export const setSelectedFeatureUpdater = (
  state: VisState,
  {feature, selectionContext}: VisStateActions.SetSelectedFeatureUpdaterAction
): VisState => {
    throw new Error("STUB");
};

/**
 * Delete existing feature from filters
 * @memberof visStateUpdaters
 */
export function deleteFeatureUpdater(
  state: VisState,
  {feature}: VisStateActions.DeleteFeatureUpdaterAction
): VisState {
    throw new Error("STUB");
}

/**
 * Toggle feature as layer filter
 * @memberof visStateUpdaters
 */
export function setPolygonFilterLayerUpdater(
  state: VisState,
  payload: VisStateActions.SetPolygonFilterLayerUpdaterAction
): VisState {
    throw new Error("STUB");
}

/**
 * Apply polygon filter to all visible layers
 * @memberof visStateUpdaters
 */
export function setPolygonFilterAllLayersUpdater(
  state: VisState,
  payload: VisStateActions.SetPolygonFilterAllLayersUpdaterAction
): VisState {
    throw new Error("STUB");
}

/**
 * @memberof visStateUpdaters
 * @public
 */
export function sortTableColumnUpdater(
  state: VisState,
  {dataId, column, mode}: VisStateActions.SortTableColumnUpdaterAction
): VisState {
    throw new Error("STUB");
}

/**
 * @memberof visStateUpdaters
 * @public
 */
export function pinTableColumnUpdater(
  state: VisState,
  {dataId, column}: VisStateActions.PinTableColumnUpdaterAction
): VisState {
    throw new Error("STUB");
}

/**
 * Copy column content as strings
 * @memberof visStateUpdaters
 * @public
 */
export function copyTableColumnUpdater(
  state: VisState,
  {dataId, column}: VisStateActions.CopyTableColumnUpdaterAction
): VisState {
    throw new Error("STUB");
}

/**
 * Set display format from columns from user selection
 * @memberof visStateUpdaters
 * @public
 */
export function setColumnDisplayFormatUpdater(
  state: VisState,
  {dataId, formats}: VisStateActions.SetColumnDisplayFormatUpdaterAction
): VisState {
    throw new Error("STUB");
}

/**
 * Update editor
 */
export function toggleEditorVisibilityUpdater(
  state: VisState,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  action: VisStateActions.ToggleEditorVisibilityUpdaterAction
): VisState {
    throw new Error("STUB");
}

export function setFilterAnimationTimeConfigUpdater(
  state: VisState,
  {idx, config}: VisStateActions.SetFilterAnimationTimeConfigAction
): VisState {
    throw new Error("STUB");
}

function checkTimeConfigArgs(config) {
    throw new Error("STUB");
}

/**
 * Update editor
 */
export function setLayerAnimationTimeConfigUpdater(
  state: VisState,
  {config}: VisStateActions.SetLayerAnimationTimeConfigAction
): VisState {
    throw new Error("STUB");
}

/**
 * Update editor
 */
export function layerFilteredItemsChangeUpdater<S extends VisState>(
  state: S,
  action: VisStateActions.LayerFilteredItemsChangeAction
): S {
    throw new Error("STUB");
}

/**
 * Update WMS feature info and pin tooltip
 */
export function wmsFeatureInfoUpdater<S extends VisState>(
  state: S,
  action: VisStateActions.WMSFeatureInfoAction
): S {
    throw new Error("STUB");
}

// eslint-disable-next-line max-statements
export function syncTimeFilterWithLayerTimelineUpdater<S extends VisState>(
  state: S,
  action: VisStateActions.SyncTimeFilterWithLayerTimelineAction
): S {
    throw new Error("STUB");
}

export function setTimeFilterTimelineModeUpdater<S extends VisState>(
  state: S,
  action: VisStateActions.setTimeFilterSyncTimelineModeAction
) {
    throw new Error("STUB");
}

/**
 * Update state of the loading indicator.
 * @memberof visStateUpdaters
 * @param state visState
 * @param action
 * @param action.payload Payload with change of number of active loading actions.
 * @returns nextState
 * @public
 */
export const setLoadingIndicatorUpdater = (
  state: VisState,
  {payload: {change}}: {payload: SetLoadingIndicatorPayload}
): VisState => {
  let {loadingIndicatorValue} = state;
  if (!loadingIndicatorValue) {
    loadingIndicatorValue = 0;
  }

  return {
    ...state,
    loadingIndicatorValue: Math.max(loadingIndicatorValue + change, 0)
  };
};

function adjustAnimationConfigWithFilter<S extends VisState>(state: S, filterIdx: number): S {
  const filter = state.filters[filterIdx];
  if ((filter as TimeRangeFilter).syncedWithLayerTimeline) {
    const timelineValue = getTimelineValueFromFilter(filter);
    const value = state.animationConfig.timeSteps
      ? snapToMarks(timelineValue, state.animationConfig.timeSteps)
      : timelineValue;
    return setLayerAnimationTimeUpdater(state, {value});
  }
  return state;
}

function getTimelineValueFromFilter(filter) {
  return filter.value[filter.syncTimelineMode];
}

function getSyncAnimationMode(filter: TimeRangeFilter) {
    throw new Error("STUB");
}

function validateSyncAnimationMode(filter: TimeRangeFilter, newMode: number) {
    throw new Error("STUB");
}

function adjustTimeFilterInterval(state, filter) {
    throw new Error("STUB");
}

// Find dataId from a saved visState property:
// layers, filters, interactions, layerBlending, overlayBlending, splitMaps, animationConfig, editor
// replace it with another dataId
function defaultReplaceParentDatasetIds(value: any, dataId: string, dataIdToReplace: string) {
    throw new Error("STUB");
}

// Find datasetIds derived a saved visState Property;
function findChildDatasetIds(value) {
    throw new Error("STUB");
}

// moved unmerged layers, filters, interactions
function moveValueToBeMerged(state, propValues, {prop, toMergeProp, saveUnmerged}) {
    throw new Error("STUB");
}

function replaceDatasetAndDeps<T extends VisState>(
  state: T,
  dataId: string,
  dataIdToUse: string
): T {
  return compose_<T>([
    apply_(replaceDatasetDepsInState, {dataId, dataIdToUse}),
    apply_(removeDatasetUpdater, {dataId})
  ])(state);
}

export function prepareStateForDatasetReplace<T extends VisState>(
  state: T,
  dataId: string,
  dataIdToUse: string
): T {
  const serializedState = serializeVisState(state, state.schema);
  const nextState = replaceDatasetAndDeps(state, dataId, dataIdToUse);
  // make a copy of layerOrder, because layer id will be removed from it by calling removeLayerUpdater
  const preserveLayerOrder = [...state.layerOrder];

  // preserve dataset order
  nextState.preserveDatasetOrder = Object.keys(state.datasets).map(d =>
    { throw new Error("STUB"); }
  );

  // preserveLayerOrder
  if (nextState.layerToBeMerged?.length) {
    // copy split maps to be merged, because it will be reset in remove layer
    nextState.splitMapsToBeMerged = serializedState?.splitMaps ?? [];
    nextState.layerOrder = [...preserveLayerOrder];
  }

  return nextState;
}

export function replaceDatasetDepsInState<T extends VisState>(
  state: T,
  {dataId, dataIdToUse}: {dataId: string; dataIdToUse: string}
): T {
    throw new Error("STUB");
}

function replacePropValueInState(
  state,
  replacedItem,
  {prop, toMergeProp, getChildDatasetIds, saveUnmerged}
) {
    throw new Error("STUB");
}
