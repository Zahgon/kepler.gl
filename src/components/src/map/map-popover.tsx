// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useState, useCallback, useContext} from 'react';
import styled from 'styled-components';
import MapPopoverContentFactory from './map-popover-content';
import {Pin, ArrowLeft, ArrowRight, CursorPoint} from '../common/icons';
import {injectIntl, IntlShape} from 'react-intl';
import {FormattedMessage} from '@kepler.gl/localization';
import {RootContext} from '../context';
import {parseGeoJsonRawFeature} from '@kepler.gl/layers';
import {generateHashId, idToPolygonGeo} from '@kepler.gl/common-utils';
import {LAYER_TYPES} from '@kepler.gl/constants';
import {LayerHoverProp, getLayerHoverPropValue} from '@kepler.gl/reducers';
import {Feature, FeatureSelectionContext} from '@kepler.gl/types';
import {
  FloatingPortal,
  flip,
  offset,
  useClientPoint,
  useFloating,
  useInteractions
} from '@floating-ui/react';

const SELECTABLE_LAYERS: string[] = [LAYER_TYPES.hexagonId, LAYER_TYPES.geojson];
const MAX_WIDTH = 500;
const MAX_HEIGHT = 600;

const StyledMapPopover = styled.div`
  display: flex;
  flex-direction: column;

  max-width: ${MAX_WIDTH}px;
  max-height: ${MAX_HEIGHT}px;
  padding: 14px;
  & > * + * {
    margin-top: 6px;
  }
  ${props => { throw new Error("STUB"); }};
  font-family: ${props => { throw new Error("STUB"); }};
  font-size: 11px;
  font-weight: 500;
  background-color: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  z-index: 98; /* should be below 99 which is side pane */
  overflow-x: auto;
  box-shadow: ${props => { throw new Error("STUB"); }};

  &:hover {
    background-color: ${props => { throw new Error("STUB"); }};
  }

  .primary-label {
    color: ${props => { throw new Error("STUB"); }};
    font-size: 10px;
  }

  .map-popover__layer-info,
  .coordingate-hover-info {
    & > * + * {
      margin-top: 7px;
    }
  }

  table {
    width: auto;
    display: grid;
    border-collapse: collapse;
    row-gap: 5px;
    column-gap: 5px;
  }

  .coordingate-hover-info > table {
    grid-template-columns: auto auto auto;
  }
  .map-popover__layer-info > table {
    grid-template-columns: auto auto;
  }
  .map-popover__layer-info > table.comparing {
    grid-template-columns: auto auto auto;
  }

  tbody,
  tr {
    display: contents;
  }

  td {
    border-color: transparent;
    color: ${props => { throw new Error("STUB"); }};
  }

  td.row__value {
    text-align: right;
    font-weight: 500;
    color: ${props => { throw new Error("STUB"); }};
  }
`;

const PinnedButtons = styled.div`
  display: flex;
  align-self: center;
  align-items: center;
  justify-items: center;
  & > * + * {
    margin-left: 10px;
  }
`;

const PopoverContent = styled.div`
  display: flex;
  flex-direction: column;
  & > * + * {
    margin-top: 12px;
  }
`;

const StyledIcon = styled.div`
  color: ${props => { throw new Error("STUB"); }};

  &:hover {
    cursor: pointer;
    color: ${props => { throw new Error("STUB"); }};
  }
`;

const StyledSelectGeometry = styled.div`
  display: flex;
  align-items: center;
  color: ${props => { throw new Error("STUB"); }};
  svg {
    margin-right: 6px;
  }

  &:hover {
    cursor: pointer;
    color: ${props => { throw new Error("STUB"); }};
  }
`;

MapPopoverFactory.deps = [MapPopoverContentFactory];

export function getSelectedFeature(layerHoverProp: LayerHoverProp | null): Feature | null {
    throw new Error("STUB");
}

export type MapPopoverProps = {
  x: number;
  y: number;
  frozen?: boolean;
  coordinate: [number, number] | boolean;
  layerHoverProp: LayerHoverProp | null;
  isBase?: boolean;
  zoom: number;
  container?: HTMLElement | null;
  onClose: () => void;
  onSetFeatures: (features: Feature[]) => any;
  setSelectedFeature: (feature: Feature | null, clickContext?: FeatureSelectionContext) => any;
  featureCollection?: {
    type: string;
    features: Feature[];
  };
};

type IntlProps = {
  intl: IntlShape;
};

export default function MapPopoverFactory(
  MapPopoverContent: ReturnType<typeof MapPopoverContentFactory>
) {
    throw new Error("STUB");
}
