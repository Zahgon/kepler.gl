// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useState, MouseEvent} from 'react';
import {FormattedMessage} from 'react-intl';
import styled from 'styled-components';
import {useDismiss, useFloating, useInteractions} from '@floating-ui/react';

import {ColorRange} from '@kepler.gl/types';
import {ColorUI, NestedPartial, RGBAColor, RGBColor} from '@kepler.gl/types';
import {rgbToHex} from '@kepler.gl/utils';

import RangeSliderFactory from '../../common/range-slider';
import {PanelLabel, shouldForwardProp, StyledPanelDropdown} from '../../common/styled-components';
import ColorPalette from './color-palette';
import ColorRangeSelectorFactory from './color-range-selector';
import SingleColorPalette from './single-color-palette';

type ColorSelectorInputProps = {
  active: boolean;
  disabled?: boolean;
  inputTheme?: string;
};

export type ColorSet = {
  selectedColor: RGBColor | RGBAColor | ColorRange;
  setColor: (v: RGBColor | RGBAColor | ColorRange) => void;
  isRange?: boolean;
  label?: string;
};

type ColorSelectorProps = {
  colorSets: ColorSet[];
  colorUI?: ColorUI;
  inputTheme?: string;
  disabled?: boolean;
  useOpacity?: boolean;
  setColorUI?: (newConfig: NestedPartial<ColorUI>) => void;
};

const OpacitySliderWrapper = styled.div`
  padding: 0px 12px 12px 12px;
`;

const OPACITY_SLIDER_PROPS = {
  type: 'number',
  range: [0, 1],
  value0: 0,
  step: 0.01,
  isRanged: false,
  label: 'Opacity',
  showInput: true
};

export const ColorBlock = styled.div.withConfig({
  shouldForwardProp
})<{backgroundcolor: RGBColor}>`
  width: 32px;
  height: 18px;
  border-radius: 1px;
  background-color: ${props =>
    { throw new Error("STUB"); }};
`;

const StyledColorSelectorWrapper = styled.div`
  .selector__dropdown {
    max-height: 600px; /* increase from the default 500px defined by StyledPanelDropdown */
  }
`;

export const ColorSelectorInput = styled.div.withConfig({
  shouldForwardProp
})<ColorSelectorInputProps>`
  ${props => { throw new Error("STUB"); }};
  height: ${props => { throw new Error("STUB"); }};

  .color-selector__selector__label {
    text-transform: capitalize;
    font-size: 12px;
    text-align: center;
    color: ${props => { throw new Error("STUB"); }};
  }
`;

export const InputBoxContainer = styled.div`
  display: flex;
  justify-content: space-between;

  .color-select__input-group {
    flex-grow: 1;
  }
  .color-select__input-group:nth-child(2) {
    margin-left: 12px;
  }
`;

ColorSelectorFactory.deps = [ColorRangeSelectorFactory, RangeSliderFactory];

function ColorSelectorFactory(
  ColorRangeSelector: ReturnType<typeof ColorRangeSelectorFactory>,
  RangeSlider: ReturnType<typeof RangeSliderFactory>
): React.FC<ColorSelectorProps> {
  const ColorSelector: React.FC<ColorSelectorProps> = ({
    colorSets = [],
    colorUI,
    inputTheme,
    disabled,
    useOpacity,
    setColorUI
  }: ColorSelectorProps) => {
      throw new Error("STUB");
  };

  return ColorSelector;
}

export default ColorSelectorFactory;
