// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useMemo} from 'react';
import styled from 'styled-components';

import {rgbToHex} from '@kepler.gl/utils';

import {Button} from '../common/styled-components';
import Portaled from '../common/portaled';
import SingleColorPalette from '../side-panel/layer-panel/single-color-palette';

export type SingleColorPickerProps = {
  color: [number, number, number];
  onSetColor: (value: [number, number, number]) => void;
  label: string;
  Icon: React.ElementType;
};

export const StyledPanelDropdown = styled.div`
  ${props => { throw new Error("STUB"); }}
  background-color: ${props => { throw new Error("STUB"); }};
  box-shadow: ${props => { throw new Error("STUB"); }};
  border-radius: ${props => { throw new Error("STUB"); }};
  overflow-y: auto;
  max-height: 500px;
  position: relative;
  z-index: 999;
  width: 220px;
`;

const StyledConfigSection = styled.div`
  display: flex;
  flex-direction: column;
`;

const SectionTitle = styled.div`
  font-size: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  margin-bottom: 8px;
`;

const StyledDropdownButtonWrapper = styled.div`
  align-self: flex-start;
  .button {
    color: ${props => { throw new Error("STUB"); }};
    display: flex;
    gap: 5px;
    border: none;
    transition: background 0.2s;
    background-color: ${props => { throw new Error("STUB"); }};
    padding: 8px 5px 8px 10px;
    &:active {
      color: ${props => { throw new Error("STUB"); }};
      background-color: ${props => { throw new Error("STUB"); }};
    }
    &:hover {
      color: ${props => { throw new Error("STUB"); }};
      background-color: ${props => { throw new Error("STUB"); }};
    }
    & > svg {
      margin-right: 0;
    }
  }
`;

const DEFAULT_OFFSET = {
  top: 0,
  left: 0
};

const SingleColorPickerDropdown = ({
  isOpened,
  onClose,
  selectedColor,
  onSelectColor,
  offset = DEFAULT_OFFSET
}) => {
    throw new Error("STUB");
};

const CompactColorPicker: React.FC<SingleColorPickerProps> = ({
  color,
  onSetColor,
  Icon,
  label
}: SingleColorPickerProps) => {
    throw new Error("STUB");
};

export default CompactColorPicker;
