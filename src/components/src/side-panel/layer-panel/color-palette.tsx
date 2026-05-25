// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import {HexColor, RGBColor} from '@kepler.gl/types';
import styled, {IStyledComponent} from 'styled-components';
import classnames from 'classnames';
import {BaseComponentProps} from '../../types';

type ColorPaletteProps = BaseComponentProps & {
  colors: RGBColor | HexColor[];
  colorWidths?: number[] | null;
  height?: number;
  isSelected?: boolean;
  isReversed?: boolean;
  className?: string;
};

const PaletteWrapper = styled.div.attrs({
  className: 'color-range-palette__inner'
})`
  border-radius: 2px;
  display: flex;
  flex-direction: row;
  flex-grow: 1;
  justify-content: space-between;
  overflow: hidden;
`;

export type PaletteContainerProps = BaseComponentProps & {
  $isColorChart?: boolean;
  $isSelected?: boolean;
};

const PaletteContainer: IStyledComponent<'web', PaletteContainerProps> = styled.div.attrs(
  props => { throw new Error("STUB"); }
)<PaletteContainerProps>`
  display: flex;
  flex-grow: 1;
  border-width: ${props => { throw new Error("STUB"); }};
  border-style: solid;
  border-color: ${props => { throw new Error("STUB"); }};
  padding: ${props => { throw new Error("STUB"); }};
  border-radius: 4px;
`;

const StyledColorBlock = styled.div.attrs({
  className: 'color-range-palette__block'
})`
  flex-grow: 1;
`;

const ColorPalette = ({
  colors = [],
  height = 10,
  colorWidths = null,
  className = '',
  isSelected = false,
  isReversed = false
}: ColorPaletteProps) => {
    throw new Error("STUB");
};

export default ColorPalette;
