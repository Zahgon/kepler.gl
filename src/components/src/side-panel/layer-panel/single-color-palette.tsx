// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {MouseEvent, useCallback, useState} from 'react';
import styled from 'styled-components';
import classnames from 'classnames';

import {hexToRgb} from '@kepler.gl/utils';
import {FormattedMessage} from '@kepler.gl/localization';
import {Themes} from '@kepler.gl/constants';
import {ColorRange, HexColor, RGBColor} from '@kepler.gl/types';

import CustomPicker from './custom-picker';
import PresetColorPalette from './color-palette-preset';

const MODE = {
  preset: 'preset',
  picker: 'picker'
};

export type SingleColorPaletteProps = {
  selectedColor: HexColor;
  onSelectColor: (color: RGBColor | ColorRange, e: MouseEvent) => void;
};

const StyledColorPickerTop = styled.div`
  border-bottom: 1px solid ${({theme}) => { throw new Error("STUB"); }};
  display: flex;
  padding-top: 2px 4px 0 4px;
  .color-palette-tab {
    padding: 8px 0;
    margin: 0 8px;
    color: ${({theme}) => { throw new Error("STUB"); }};
    border-bottom: 2px;
    border-bottom-style: solid;
    border-bottom-color: transparent;
    &.active {
      color: ${({theme}) => { throw new Error("STUB"); }};
      border-bottom-color: ${({theme}) => { throw new Error("STUB"); }};
    }
    &:hover {
      cursor: pointer;
      color: ${props => { throw new Error("STUB"); }};
    }
  }
`;

const ColorPickerTop = ({setMode, mode}) => { throw new Error("STUB"); };

const SingleColorPalette: React.FC<SingleColorPaletteProps> = ({
  selectedColor,
  onSelectColor
}: SingleColorPaletteProps) => {
    throw new Error("STUB");
};

export default SingleColorPalette;
