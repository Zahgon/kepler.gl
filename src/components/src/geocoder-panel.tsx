// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback} from 'react';
import styled, {IStyledComponent} from 'styled-components';
import classnames from 'classnames';
import {processRowObject} from '@kepler.gl/processors';
import {FlyToInterpolator} from '@deck.gl/core';
import {getCenterAndZoomFromBounds} from '@kepler.gl/utils';
import {
  GEOCODER_DATASET_NAME,
  GEOCODER_LAYER_ID,
  GEOCODER_GEO_OFFSET,
  GEOCODER_ICON_COLOR,
  GEOCODER_ICON_SIZE
} from '@kepler.gl/constants';
import {AddDataToMapOptions, MapState, ProtoDataset, UiState, Viewport} from '@kepler.gl/types';
import {ActionHandler, removeDataset, updateMap, updateVisData} from '@kepler.gl/actions';

import Geocoder, {Result} from './geocoder/geocoder';
type MapViewState = {
  latitude: number;
  longitude: number;
  zoom: number;
  bearing?: number;
  pitch?: number;
  transitionDuration?: number;
  transitionInterpolator?: object;
};

import {BaseComponentProps} from './types';

const ICON_LAYER = {
  id: GEOCODER_LAYER_ID,
  type: 'icon',
  config: {
    label: 'Geocoder Layer',
    color: GEOCODER_ICON_COLOR,
    dataId: GEOCODER_DATASET_NAME,
    columns: {
      lat: 'lt',
      lng: 'ln',
      icon: 'icon',
      label: 'text'
    },
    isVisible: true,
    hidden: true,
    visConfig: {
      radius: GEOCODER_ICON_SIZE
    }
  }
};

function generateConfig(layerOrder) {
    throw new Error("STUB");
}

export type StyledGeocoderPanelProps = BaseComponentProps & {
  unsyncedViewports?: boolean;
  index?: number;
  width?: number;
};

const StyledGeocoderPanel: IStyledComponent<
  'web',
  StyledGeocoderPanelProps
> = styled.div<StyledGeocoderPanelProps>`
  position: absolute;
  top: ${props => { throw new Error("STUB"); }}px;
  right: ${props =>
    { throw new Error("STUB"); }};
  width: ${props => { throw new Error("STUB"); }}px;
  box-shadow: ${props => { throw new Error("STUB"); }};
  z-index: 100;
`;

function generateGeocoderDataset(lat: number, lon: number, text?: string): ProtoDataset | null {
    throw new Error("STUB");
}

function isValid(key) {
  return /pk\..*\..*/.test(key);
}

export function getUpdateVisDataPayload(
  lat: number,
  lon: number,
  text?: string
): [ProtoDataset[], AddDataToMapOptions] | null {
    throw new Error("STUB");
}

interface GeocoderPanelProps {
  isGeocoderEnabled: boolean;
  mapState: MapState;
  uiState: UiState;
  mapboxApiAccessToken: string;
  updateVisData: ActionHandler<typeof updateVisData>;
  removeDataset: ActionHandler<typeof removeDataset>;
  updateMap: ActionHandler<typeof updateMap>;
  layerOrder: string[];
  limitSearch?: boolean;

  transitionDuration?: MapViewState['transitionDuration'];
  width?: number;
  className?: string;
  index: number;
  unsyncedViewports: boolean;
}

export default function GeocoderPanelFactory(): React.FC<GeocoderPanelProps> {
    throw new Error("STUB");
}
