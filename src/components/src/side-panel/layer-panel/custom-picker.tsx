// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import styled, {withTheme} from 'styled-components';
import {SketchPicker, ColorChangeHandler} from 'react-color';

import {HexColor} from '@kepler.gl/types';
import {panelBackground} from '@kepler.gl/styles';

import {BaseComponentProps} from '../../types';

// This was put in because 3rd party library react-color doesn't yet cater for customized color of child component <SketchField> which contains HEX/RGB input text box
// Issue raised: https://github.com/casesandberg/react-color/issues/631

type StyledPickerProps = {
  type?: string;
  active?: boolean;
} & BaseComponentProps;

const StyledPicker = styled.div<StyledPickerProps>`
  .sketch-picker {
    span {
      color: ${props => { throw new Error("STUB"); }} !important;
      font-family: ${props => { throw new Error("STUB"); }};
    }
    input {
      text-align: center;
      font-family: ${props => { throw new Error("STUB"); }};
      color: ${props => { throw new Error("STUB"); }} !important;
      border-color: ${props => { throw new Error("STUB"); }} !important;
      box-shadow: none !important;
      background-color: ${props => { throw new Error("STUB"); }} !important;

      &:hover {
        cursor: ${props => { throw new Error("STUB"); }};
        background-color: ${props =>
          { throw new Error("STUB"); }};
        border-color: ${props =>
          { throw new Error("STUB"); }};
      }

      &:active,
      &:focus,
      &.focus,
      &.active {
        outline: 0;
        background-color: ${props => { throw new Error("STUB"); }};
        border-color: ${props => { throw new Error("STUB"); }};
        box-shadow: ${props => { throw new Error("STUB"); }};
      }
    }
    label {
      color: ${props => { throw new Error("STUB"); }} !important;
    }
  }
`;

const PRESET_COLORS = [];

type CustomPickerProps = {
  color: HexColor;
  theme: {
    panelBackground: string;
  };
  onChange: ColorChangeHandler;
};

const defaultProps: CustomPickerProps = {
  color: '#f00',
  theme: {
    panelBackground
  },
  onChange: () => {
      throw new Error("STUB");
  }
};

// Note: When using SketchPicker, the parent component CustomPicker can be invoked as a function without props by ReactDOM.
const CustomPicker: React.FC<CustomPickerProps> = (props = defaultProps) => {
    throw new Error("STUB");
};

export default withTheme(CustomPicker) as React.FC<Omit<CustomPickerProps, 'theme'>>;
