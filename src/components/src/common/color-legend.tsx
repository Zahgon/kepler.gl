// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useMemo} from 'react';
import styled, {css} from 'styled-components';

import {SCALE_TYPES} from '@kepler.gl/constants';
import {Layer} from '@kepler.gl/layers';
import {ColorRange, HexColor, MapState} from '@kepler.gl/types';
import {
  getLayerColorScale,
  getLegendOfScale,
  getVisualChannelScaleByZoom,
  colorMapToCategoricalColorBreaks,
  isObject
} from '@kepler.gl/utils';

import {Reset} from './icons';
import {InlineInput} from './styled-components';

const ROW_H = 15;
const GAP = 2;
const RECT_W = 20;

const stopClickPropagation = e => { throw new Error("STUB"); };

const inputCss = css`
  input {
    pointer-events: none;
  }
`;
const StyledLegend = styled.div<{$disableEdit: boolean; isExpanded?: boolean}>`
  ${props => { throw new Error("STUB"); }};
  ${props => { throw new Error("STUB"); }};
  overflow-y: auto;
  overflow-x: hidden;
  margin-bottom: ${GAP}px;
  display: grid;
  grid-row-gap: ${GAP}px;
  padding: 2px 0;

  ${props => { throw new Error("STUB"); }}
`;

const StyledLegendRow = styled.div`
  display: flex;
  align-items: center;
  height: 20px;
  min-width: 0;
`;

export function ResetColorLabelFactory() {
    throw new Error("STUB");
}

const StyleInlineInput = styled(InlineInput)`
  font-size: 9.5px;
  line-height: ${ROW_H}px;
  height: ${ROW_H}px;
  color: ${props => { throw new Error("STUB"); }};
  width: unset;
  padding: 2px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin: 0 ${GAP}px;
  :hover {
    height: ${ROW_H}px;
  }
`;

export type LegendRowEditorProps = {
  color: string;
  label: string;
  customLabel?: string;
  onEdit: (newValue: string) => void;
  disabled?: boolean;
};
export function LegendRowEditorFactory() {
    throw new Error("STUB");
}

const LegendRowStyle = {
  width: `${RECT_W}px`,
  height: `${ROW_H}px`
};

export function LegendColorDisplayFactory() {
    throw new Error("STUB");
}

const StyledLabel = styled.div`
  font-size: 10px;
  color: ${props => { throw new Error("STUB"); }};
  padding-left: 2px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export type LegendRowProps = {
  label: string;
  customLabel?: string;
  displayLabel?: boolean;
  color: string;
  onUpdateLabel?: (selectedColor: string, newLabel: string) => void;
  onResetLabel?: (color: string) => void;
  disableEdit?: boolean;
};

LegendRowFactory.deps = [LegendColorDisplayFactory, LegendRowEditorFactory, ResetColorLabelFactory];
export function LegendRowFactory(
  LegendColorDisplay: ReturnType<typeof LegendColorDisplayFactory>,
  LegendRowEditor: ReturnType<typeof LegendRowEditorFactory>,
  ResetColorLabel: ReturnType<typeof ResetColorLabelFactory>
) {
    throw new Error("STUB");
}

const overrideColorLegends = (colorLegends, overrides) => {
    throw new Error("STUB");
};

type OverrideByCustomLegendOptions = {
  /**
   * Legend parameters to override
   */
  colorLegends?: Record<string, any>;
  /**
   * Original Legends
   */
  currentLegends?: ReturnType<typeof getLegendOfScale>;
};

/**
 * Overrides legend labels with color legends.
 * @param param0 Legend info and override parameters.
 * @returns Original or overriden lenends.
 */
function overrideByCustomLegend({colorLegends, currentLegends}: OverrideByCustomLegendOptions) {
    throw new Error("STUB");
}

export function useLayerColorLegends(
  layer: ColorLegendProps['layer'],
  scaleType: ColorLegendProps['scaleType'],
  domain: ColorLegendProps['domain'],
  range: ColorLegendProps['range'],
  isFixed: ColorLegendProps['isFixed'],
  fieldType: ColorLegendProps['fieldType'],
  labelFormat: ColorLegendProps['labelFormat'],
  mapState: ColorLegendProps['mapState']
): Legend[] {
    throw new Error("STUB");
}

export type ColorLegendProps = {
  layer: Layer;
  scaleType: string;
  domain: number[] | string[];
  fieldType?: string | null;
  range?: ColorRange | null;
  labelFormat?: (n: any) => string;
  displayLabel?: boolean;
  disableEdit?: boolean;
  mapState?: MapState;
  isFixed?: boolean;
  isExpanded?: boolean;
  onUpdateColorLegend?: (colorLegends: {[key: HexColor]: string}) => void;
};

export type Legend = {
  data: string;
  label: string;
  override?: boolean;
};

ColorLegendFactory.deps = [LegendRowFactory];
function ColorLegendFactory(LegendRow: ReturnType<typeof LegendRowFactory>) {
    throw new Error("STUB");
}

export default ColorLegendFactory;
