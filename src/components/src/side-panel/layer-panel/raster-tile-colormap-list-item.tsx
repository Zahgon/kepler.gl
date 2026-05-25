// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled from 'styled-components';

import {getCategoricalColormapDataUrl, RasterLayerResources} from '@kepler.gl/layers';
import type {CategoricalColormapOptions} from '@kepler.gl/layers';

const StyledColorMapListItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  .color-name {
    width: calc(40% - 8px);
    margin-right: 8px;
    color: ${props => { throw new Error("STUB"); }};
  }
  .color-image {
    width: 60%;
    height: 10px;
    border-radius: 2px;
    background: ${props => { throw new Error("STUB"); }};
    overflow: hidden;
    display: flex;
  }
`;

const ColorMapImg: React.FC<{id: string; categoricalOptions: CategoricalColormapOptions}> = ({
  id,
  categoricalOptions
}) => {
    throw new Error("STUB");
};

export const ColorMapListItem: React.FC<{
  value: {id: string; label: string};
  categoricalOptions: CategoricalColormapOptions;
}> = ({value, categoricalOptions}) => { throw new Error("STUB"); };

export const getColorMapListItemComponent = (
  categoricalOptions: CategoricalColormapOptions
): React.FC<{
  value: {id: string; label: string};
}> => {
    throw new Error("STUB");
};
