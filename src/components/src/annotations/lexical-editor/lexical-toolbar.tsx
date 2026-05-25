// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {FC, useCallback, useEffect, useRef, useState} from 'react';
import styled from 'styled-components';
import {useLexicalComposerContext} from '@lexical/react/LexicalComposerContext';

import {FONT_FAMILY_OPTIONS, FONT_SIZE_OPTIONS} from './lexical-constants';
import {useLexicalTextStyle, useLexicalTextFormat, useInsertLexicalLink} from './use-lexical-toolbar';
import SingleColorPalette from '../../side-panel/layer-panel/single-color-palette';

export type LexicalToolbarProps = {
  isEditingText?: boolean;
  textVerticalAlign?: 'top' | 'bottom' | 'middle';
  onChangeTextVerticalAlign?: (value: 'top' | 'bottom' | 'middle') => void;
};

const ToolbarContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 4px 0;
`;

const ToolbarRow = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  flex-wrap: wrap;
`;

const ToolbarDivider = styled.div`
  height: 20px;
  width: 0;
  border-left: 1px solid rgba(255, 255, 255, 0.3);
  margin: 0 4px;
`;

const ToolbarSelect = styled.select`
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 3px;
  padding: 2px 4px;
  font-size: 11px;
  cursor: pointer;
  max-width: 90px;
  &:focus {
    outline: none;
    border-color: rgba(255, 255, 255, 0.5);
  }
`;

const ToolbarButton = styled.button<{$active?: boolean}>`
  background: ${props => { throw new Error("STUB"); }};
  color: #fff;
  border: none;
  border-radius: 3px;
  padding: 3px 6px;
  font-size: 12px;
  cursor: pointer;
  min-width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }
  &:disabled {
    opacity: 0.4;
    cursor: default;
    &:hover {
      background: transparent;
    }
  }
`;

const ColorSwatch = styled.div<{$color: string}>`
  width: 14px;
  height: 14px;
  border-radius: 2px;
  background-color: ${props => { throw new Error("STUB"); }};
  border: 1px solid rgba(255, 255, 255, 0.3);
`;

const ColorPickerPopover = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 4px;
  background: rgba(30, 33, 40, 0.98);
  border-radius: 6px;
  padding: 8px;
  z-index: 20;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 120px;
`;

const ColorPresetRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 4px;
  border-radius: 3px;
  cursor: pointer;
  font-size: 11px;
  color: #fff;
  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

const ColorPresetSwatch = styled.div<{$color: string; $isSelected?: boolean}>`
  width: 16px;
  height: 16px;
  border-radius: 3px;
  background: ${props => { throw new Error("STUB"); }};
  border: 1.5px solid ${props => { throw new Error("STUB"); }};
  flex-shrink: 0;
`;

const CustomPickerWrapper = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  padding-top: 4px;
  margin-top: 2px;
`;

const SingleColorPaletteWrapper = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 4px;
  z-index: 30;
  background: ${props => { throw new Error("STUB"); }};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  border-radius: 6px;
  overflow: hidden;
  width: 220px;
`;

type ColorPickerButtonProps = {
  color: string;
  presets: Array<{color: string; label: string}>;
  title: string;
  label?: string;
  renderIcon?: () => React.ReactNode;
  onSelectColor: (color: string) => void;
};

const ColorPickerWrapper = styled.div`
  position: relative;
`;

const ColorPickerButton: FC<ColorPickerButtonProps> = ({color, presets, title, label, renderIcon, onSelectColor}) => {
    throw new Error("STUB");
};

const FONT_COLOR_PRESETS = [
  {color: '#FFFFFF', label: 'White'},
  {color: '#000000', label: 'Black'}
];

const BG_COLOR_PRESETS = [
  {color: 'transparent', label: 'No fill'},
  {color: '#000000', label: 'Black'},
  {color: '#FFFFFF', label: 'White'}
];

export const LexicalToolbar: FC<LexicalToolbarProps> = ({
  isEditingText,
  textVerticalAlign,
  onChangeTextVerticalAlign
}) => {
    throw new Error("STUB");
};
