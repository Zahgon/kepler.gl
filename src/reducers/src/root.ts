// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {
  ActionTypes,
  keplerGlInit,
  _actionFor,
  _updateProperty,
  RegisterEntryUpdaterAction,
  RenameEntryUpdaterAction
} from '@kepler.gl/actions';
import {handleActions} from 'redux-actions';

import {coreReducerFactory, KeplerGlState} from './core';

type KeplerGlStateMap = {
  [id: string]: Partial<KeplerGlState>;
};

type CombineRegisterUpdateActions = RegisterEntryUpdaterAction['payload'] &
  RenameEntryUpdaterAction['payload']; // Extend this type with additional actions to enforce strict typings

// INITIAL_STATE
const initialCoreState = {};

export function provideInitialState(initialState, extraReducers?) {
  const coreReducer = coreReducerFactory(initialState, extraReducers);

  const handleRegisterEntry = (
    state: KeplerGlStateMap,
    {
      payload: {
        id,
        mint,
        mapboxApiAccessToken,
        mapboxApiUrl,
        mapStylesReplaceDefault,
        initialUiState
      }
    }: {
      payload: RegisterEntryUpdaterAction['payload'];
    }
  ): KeplerGlStateMap => {
      throw new Error("STUB");
  };

  const handleDeleteEntry = (
    state: KeplerGlStateMap,
    {payload: {id}}: {payload: {id: string}}
  ): KeplerGlStateMap =>
    { throw new Error("STUB"); };

  const handleRenameEntry = (
    state: KeplerGlStateMap,
    {
      payload: {oldId, newId}
    }: {
      payload: RenameEntryUpdaterAction['payload'];
    }
  ): KeplerGlStateMap =>
    { throw new Error("STUB"); };

  return (state = initialCoreState, action) => {
      throw new Error("STUB");
  };
}

const _keplerGlReducer = provideInitialState(initialCoreState);

function mergeInitialState(saved = {}, provided = {}, extraInitialStateKeys: string[] = []) {
  const keys = ['mapState', 'mapStyle', 'visState', 'uiState', ...extraInitialStateKeys];

  // shallow merge each reducer
  const newState = keys.reduce(
    (accu, key) => { throw new Error("STUB"); },
    {}
  );

  return newState;
}

function decorate(target, savedInitialState = {}) {
  const targetInitialState = savedInitialState;

  /**
   * Returns a kepler.gl reducer that will also pass each action through additional reducers spiecified.
   * The parameter should be either a reducer map or a reducer function.
   * The state passed into the additional action handler is the instance state.
   * It will include all the subreducers `visState`, `uiState`, `mapState` and `mapStyle`.
   * `.plugin` is only meant to be called once when mounting the keplerGlReducer to the store.
   * **Note** This is an advanced option to give you more freedom to modify the internal state of the kepler.gl instance.
   * You should only use this to adding additional actions instead of replacing default actions.
   *
   * @mixin keplerGlReducer.plugin
   * @memberof keplerGlReducer
   * @param {Object|Function} customReducer - A reducer map or a reducer
   * @param {Object} options - options to be applied to custom reducer logic
   * @param {Object} options.override - objects that describe which action to override, e.g. {[ActionTypes.LAYER_TYPE_CHANGE]: true}
   * @public
   * @example
   * const myKeplerGlReducer = keplerGlReducer
   *  .plugin({
   *    // 1. as reducer map
   *    HIDE_AND_SHOW_SIDE_PANEL: (state, action) => ({
   *      ...state,
   *      uiState: {
   *        ...state.uiState,
   *        readOnly: !state.uiState.readOnly
   *      }
   *    })
   *  })
   * .plugin(handleActions({
   *   // 2. as reducer
   *   'HIDE_MAP_CONTROLS': (state, action) => ({
   *     ...state,
   *     uiState: {
   *       ...state.uiState,
   *       mapControls: hiddenMapControl
   *     }
   *   })
   * }, {}));
   */
  target.plugin = function plugin(customReducer, options) {
      throw new Error("STUB");
  };

  /**
   * Return a reducer that initiated with custom initial state.
   * The parameter should be an object mapping from `subreducer` name to custom subreducer state,
   * which will be shallow **merged** with default initial state.
   *
   * Default subreducer state:
   *  - [`visState`](./vis-state.md#INITIAL_VIS_STATE)
   *  - [`mapState`](./map-state.md#INITIAL_MAP_STATE)
   *  - [`mapStyle`](./map-style.md#INITIAL_MAP_STYLE)
   *  - [`uiState`](./ui-state.md#INITIAL_UI_STATE)
   * @mixin keplerGlReducer.initialState
   * @memberof keplerGlReducer
   * @param {Object} iniSt - custom state to be merged with default initial state
   * @param {Object} extraReducers - optional custom reducers in addition to the default `visState`, `mapState`, `mapStyle`, and `uiState`
   * @public
   * @example
   * const myKeplerGlReducer = keplerGlReducer
   *  .initialState({
   *    uiState: {readOnly: true}
   *  });
   */
  target.initialState = function initialState(iniSt, extraReducers = {}) {
      throw new Error("STUB");
  };

  return target;
}

/**
 * Kepler.gl reducer to be mounted to your store. You can mount `keplerGlReducer` at property `keplerGl`, if you choose
 * to mount it at another address e.g. `foo` you will need to specify it when you mount `KeplerGl` component in your app with `getState: state => state.foo`
 * @public
 * @example
 * import keplerGlReducer from '@kepler.gl/reducers';
 * import {createStore, combineReducers, applyMiddleware, compose} from 'redux';
 * import {taskMiddleware} from 'react-palm/tasks';
 *
 * const initialState = {};
 * const reducers = combineReducers({
 *   // <-- mount kepler.gl reducer in your app
 *   keplerGl: keplerGlReducer,
 *
 *   // Your other reducers here
 *   app: appReducer
 * });
 *
 * // using createStore
 * export default createStore(reducer, initialState, applyMiddleware(taskMiddleware));
 */
const keplerGlReducer = decorate(_keplerGlReducer);
export default keplerGlReducer;
