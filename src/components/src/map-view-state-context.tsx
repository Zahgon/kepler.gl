// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useState, useEffect, createContext} from 'react';
import isEqual from 'lodash/isEqual';
import pick from 'lodash/pick';
type MapViewState = {
  latitude: number;
  longitude: number;
  zoom: number;
  bearing?: number;
  pitch?: number;
  maxPitch?: number;
};
import {pickViewportPropsFromMapState} from '@kepler.gl/reducers';

import {MapState} from '@kepler.gl/types';

export type MapViewStateContextType = {
  getInternalViewState: (index?: number) => MapViewState;
  setInternalViewState: (viewState?: MapViewState, index?: number) => void;
};

export const MapViewStateContext: React.Context<MapViewStateContextType> = createContext({
  getInternalViewState: () => { throw new Error("STUB"); },
  setInternalViewState: () => {
      throw new Error("STUB");
  }
});

/**
 * This context provider is used to localize the map view state so
 * that changes to the map view state do not affect the rest of the app,
 * mainly to prevent issues we experienced with basemap/deck viewport syncing.
 */

export const MapViewStateContextProvider = ({
  mapState,
  children
}: {
  mapState: MapState;
  children: React.ReactNode;
}) => {
    throw new Error("STUB");
};
