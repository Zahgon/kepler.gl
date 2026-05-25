// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled from 'styled-components';
import Checkbox from './checkbox';
import {generateHashId} from '@kepler.gl/common-utils';

const MapLayerSelect = styled.div`
  padding: 12px;

  .map-layer-selector__item {
    margin: 12px 0;
  }
`;
interface Layer {
  id: string;
  name: string;
  isVisible: boolean;
}

interface MapLayerSelectorProps {
  layers: Layer[];
  onMapToggleLayer: (layerId: string) => void;
}

/** @type {typeof import('./map-layer-selector').default} */
const MapLayerSelector = ({layers, onMapToggleLayer}: MapLayerSelectorProps) => { throw new Error("STUB"); };

export default MapLayerSelector;
