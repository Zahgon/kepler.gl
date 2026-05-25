// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {MouseEvent, useCallback, useMemo} from 'react';
import styled from 'styled-components';
import {KEPLER_COLOR_PALETTES, PALETTE_TYPES, ColorPalette} from '@kepler.gl/constants';
import {FormattedMessage} from '@kepler.gl/localization';
import {ColorRange, ColorUI, NestedPartial} from '@kepler.gl/types';
import {
  hasColorMap,
  updateColorRangeBySelectedPalette,
  paletteIsSteps,
  paletteIsType,
  paletteIsColorBlindSafe
} from '@kepler.gl/utils';
import ItemSelector from '../../common/item-selector/item-selector';
import {PanelLabel, Tooltip} from '../../common/styled-components';
import Switch from '../../common/switch';
import ColorPalettePanel from './color-palette';
import CustomPaletteFactory from './custom-palette';

import {capitalizeFirstLetter} from '@kepler.gl/utils';
import {range} from 'd3-array';

type ColorRangeSelectorProps = {
  colorPalettes?: ColorPalette[];
  colorPaletteUI: ColorUI;
  selectedColorRange: ColorRange;
  onSelectColorRange: (p: ColorRange, e: MouseEvent) => void;
  setColorPaletteUI: (newConfig: NestedPartial<ColorUI>) => void;
};

type PaletteConfigProps = {
  label: string;
  value: string | number | boolean;
  config: {
    type: string;
    options: (string | number | boolean)[];
  };
  onChange: (v: any) => void;
  disabled?: boolean;
  prop: string;
  reason?: string;
};

// @ts-ignore cant concat 'all' to PALETTE_TYPES values
export const ALL_TYPES = Object.values(PALETTE_TYPES).concat(['all']);
const MAX_STEPS = 20;
const ALL_STEPS = range(2, MAX_STEPS + 1, 1);

const StyledColorConfig = styled.div`
  padding: 12px 12px 0 12px;
`;

const StyledColorRangeSelector = styled.div.attrs({
  className: 'color-range-selector'
})`
  padding-bottom: 12px;
`;
const StyledColorPalette = styled.div`
  padding: 0 8px 8px 8px;
`;

const StyledPaletteConfig = styled.div`
  margin-bottom: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .color-palette__config__select {
    width: 40%;
    display: flex;
    flex-direction: row-reverse;

    .item-selector {
      width: 100%;
    }
  }
`;

const CONFIG_SETTINGS = {
  type: {
    type: 'select',
    options: ALL_TYPES
  },
  steps: {
    type: 'select',
    options: ALL_STEPS,
    disabled: colorRange => { throw new Error("STUB"); },
    reason: 'color.disableStepReason'
  },
  reversed: {
    type: 'switch',
    options: [true, false]
  },
  colorBlindSafe: {
    type: 'switch',
    options: [true, false]
  },
  custom: {
    label: 'customPalette',
    type: 'switch',
    options: [true, false]
  }
};
const displayOption = d => capitalizeFirstLetter(d);
const getOptionValue = d => { throw new Error("STUB"); };
const noop = () => {
    throw new Error("STUB");
};

ColorRangeSelectorFactory.deps = [CustomPaletteFactory];
function ColorRangeSelectorFactory(
  CustomPalette: ReturnType<typeof CustomPaletteFactory>
): React.FC<ColorRangeSelectorProps> {
    throw new Error("STUB");
}

export const PaletteConfig: React.FC<PaletteConfigProps> = ({
  prop,
  label,
  value,
  config: {type, options},
  onChange,
  disabled,
  reason
}) => {
    throw new Error("STUB");
};
const StyledColorRange = styled.div.attrs({
  className: 'color-palette-outer'
})`
  padding: 0 8px;
  &:hover {
    background-color: ${props => { throw new Error("STUB"); }};
    cursor: pointer;
  }
`;

type ColorPaletteItemProps = {
  reversed?: boolean;
  selected?: ColorRange;
  colorPalette: ColorPalette;
  selectedColorRange: ColorRange;
  onSelect: (colorPalette: ColorPalette, e: MouseEvent) => void;
  steps: number;
};

export const ColorPaletteItem: React.FC<ColorPaletteItemProps> = ({
  colorPalette,
  steps,
  selectedColorRange,
  onSelect,
  reversed
}) => {
    throw new Error("STUB");
};

export default ColorRangeSelectorFactory;
