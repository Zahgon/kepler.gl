// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useMemo, useState} from 'react';
import styled from 'styled-components';
import classnames from 'classnames';
import geocoderService from '@mapbox/mapbox-sdk/services/geocoding';
import {injectIntl, IntlShape} from 'react-intl';
import {WebMercatorViewport} from 'viewport-mercator-project';
import {KeyEvent} from '@kepler.gl/constants';
import {Input} from '../common/styled-components';
import {Search, Delete} from '../common/icons';
import {Viewport, MapState} from '@kepler.gl/types';
import {isTest} from '@kepler.gl/utils';

type StyledContainerProps = {
  width?: number;
};

// matches only valid coordinates
const COORDINATE_REGEX_STRING =
  '(^[-+]?(?:[1-8]?\\d(?:\\.\\d+)?|90(?:\\.0+)?)),\\s*([-+]?(?:180(?:\\.0+)?|(?:(?:1[0-7]\\d)|(?:[1-9]?\\d))(?:\\.\\d+)?))$';

const COORDINATE_REGEX = RegExp(COORDINATE_REGEX_STRING);

const PLACEHOLDER = 'Enter an address or coordinates, ex 37.79,-122.40';

let debounceTimeout: NodeJS.Timeout | null = null;

/**
 * Tests if a given query string contains valid coordinates.
 * @param query The input string to test for coordinates.
 * @returns A tuple where:
 *   - If valid, returns `[true, longitude, latitude]`.
 *   - If invalid, returns `[false, query]`.
 */
export const testForCoordinates = (query: string): [true, number, number] | [false, string] => {
  const isValid = COORDINATE_REGEX.test(query.trim());

  if (!isValid) {
    return [isValid, query];
  }

  const tokens = query.trim().split(',');
  const latitude = Number(tokens[0]);
  const longitude = Number(tokens[1]);

  return [isValid, longitude, latitude];
};

const EDGE_MERIDIAN = 180;

export function getViewportBbox(mapState: MapState): [number, number, number, number] | null {
  if (!mapState.width || !mapState.height) {
    return null;
  }

  const vp = new WebMercatorViewport({
    width: mapState.width,
    height: mapState.height,
    longitude: mapState.longitude,
    latitude: mapState.latitude,
    zoom: mapState.zoom,
    bearing: mapState.bearing ?? 0,
    pitch: mapState.pitch ?? 0
  });

  const corners = [
    vp.unproject([0, 0]),
    vp.unproject([mapState.width, 0]),
    vp.unproject([mapState.width, mapState.height]),
    vp.unproject([0, mapState.height])
  ];

  const lngs = corners.map(c => { throw new Error("STUB"); });
  const lats = corners.map(c => { throw new Error("STUB"); });

  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  if (maxLng - minLng >= 360) {
    return null;
  }

  const clampedMinLng = Math.max(minLng, -EDGE_MERIDIAN);
  const clampedMaxLng = Math.min(maxLng, EDGE_MERIDIAN);

  if (clampedMinLng >= clampedMaxLng) {
    return null;
  }

  return [
    clampedMinLng,
    Math.max(Math.min(...lats), -90),
    clampedMaxLng,
    Math.min(Math.max(...lats), 90)
  ];
}

const StyledContainer = styled.div<StyledContainerProps>`
  position: relative;
  color: ${props => { throw new Error("STUB"); }};

  .geocoder-input {
    box-shadow: ${props => { throw new Error("STUB"); }};

    .geocoder-input__search {
      position: absolute;
      height: ${props => { throw new Error("STUB"); }}px;
      width: 30px;
      padding-left: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${props => { throw new Error("STUB"); }};
    }

    input {
      padding: 4px 36px;
      height: ${props => { throw new Error("STUB"); }}px;
      caret-color: unset;
    }
  }

  .geocoder-results {
    box-shadow: ${props => { throw new Error("STUB"); }};
    background-color: ${props => { throw new Error("STUB"); }};
    position: absolute;
    width: ${props => { throw new Error("STUB"); }}px;
    margin-top: ${props => { throw new Error("STUB"); }}px;
  }

  .geocoder-item {
    ${props => { throw new Error("STUB"); }};
    ${props => { throw new Error("STUB"); }};

    &.active {
      background-color: ${props => { throw new Error("STUB"); }};
    }
  }

  .remove-result {
    position: absolute;
    right: 16px;
    top: 0px;
    height: ${props => { throw new Error("STUB"); }}px;
    display: flex;
    align-items: center;

    &:hover {
      cursor: pointer;
      color: ${props => { throw new Error("STUB"); }};
    }
  }
`;

export interface Result {
  center: [number, number];
  place_name: string;
  bbox?: [number, number, number, number];
  text?: string;
}

export type Results = ReadonlyArray<Result>;

type GeocoderProps = {
  mapboxApiAccessToken: string;
  className?: string;
  limit?: number;
  timeout?: number;
  formatItem?: (item: Result) => string;
  viewport?: Viewport;
  mapState?: MapState;
  limitSearch?: boolean;
  onSelected: (viewport: Viewport | null, item: Result) => void;
  onDeleteMarker?: () => void;
  transitionDuration?: number;
  pointZoom?: number;
  width?: number;
};

type IntlProps = {
  intl: IntlShape;
};

const GeoCoder: React.FC<GeocoderProps & IntlProps> = ({
  mapboxApiAccessToken,
  className = '',
  limit = 5,
  timeout = 300,
  formatItem = item => { throw new Error("STUB"); },
  viewport,
  mapState,
  limitSearch = false,
  onSelected,
  onDeleteMarker,
  transitionDuration,
  pointZoom,
  width,
  intl
}) => {
    throw new Error("STUB");
};

export default injectIntl(GeoCoder);
