// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useState} from 'react';
import styled, {css} from 'styled-components';

import {rgbToHex} from '@kepler.gl/utils';
import {FormattedMessage} from '@kepler.gl/localization';
import {RGBColor} from '@kepler.gl/types';

import {Portaled} from '../..';
import {Tooltip} from '../../common/styled-components';
import CustomPicker from '../layer-panel/custom-picker';
import {ColorBlock} from '../layer-panel/color-selector';

const LayerGroupColorPickerWrapper = styled.div<{$extraMarginRight?: boolean; disabled?: boolean}>`
  margin-right: ${props => { throw new Error("STUB"); }}px;
  cursor: pointer;
  ${props =>
    { throw new Error("STUB"); }}
`;

export type LayerGroupColorPickerProps = {
  slug: string;
  color: RGBColor;
  onColorChange: (pd: RGBColor) => void;
  extraMarginRight: boolean;
  disabled: boolean;
};

LayerGroupColorPickerFactory.deps = [];

function LayerGroupColorPickerFactory() {
    throw new Error("STUB");
}

export default LayerGroupColorPickerFactory;
