// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {toArray} from '@kepler.gl/common-utils';
import {SCALE_TYPES} from '@kepler.gl/constants';
import {KeplerTable} from '@kepler.gl/table';
import {Bin, ColorMap, ColorUI, Field} from '@kepler.gl/types';
import {
  ColorBreak,
  ColorBreakOrdinal,
  colorBreaksToColorMap,
  colorMapToColorBreaks,
  isNumericColorBreaks as notOrdinalColorBreaks
} from '@kepler.gl/utils';
import React, {useCallback, useMemo, useEffect} from 'react';
import styled from 'styled-components';
import ColumnStatsChartFactory from '../../common/column-stats-chart';
import {Edit} from '../../common/icons';
import {Button} from '../../common/styled-components';
import CustomPaletteFactory, {
  ColorPaletteItem,
  ColorSwatch,
  EditableColorRange,
  CategoricalSelector,
  SetColorUIFunc
} from './custom-palette';

const StyledColorBreaksPanel = styled.div.attrs({
  className: 'styled-color-breaks-panel'
})`
  margin-bottom: 10px;
`;

const StyledColorBreaksDisplay = styled.div.attrs({
  className: 'styled-color-breaks-display'
})`
  padding: 8px 12px 0 12px;
`;

const ColorBreaksPanelWrapper = styled.div``;

type EditButtonProps = {onClickEdit: () => void};

export const EditButton: React.FC<EditButtonProps> = ({onClickEdit}) => { throw new Error("STUB"); };

export type ColorBreaksDisplayProps = {
  currentBreaks?: ColorBreak[] | ColorBreakOrdinal[] | null;
  onEdit: (() => void) | null;
};

export const ColorBreaksDisplay: React.FC<ColorBreaksDisplayProps> = ({currentBreaks, onEdit}) => {
    throw new Error("STUB");
};

export type CategoricalColorDisplayProps = {
  colorMap?: ColorMap;
  onEdit: (() => void) | null;
};

export const CategoricalColorDisplay: React.FC<CategoricalColorDisplayProps> = ({
  colorMap,
  onEdit
}: CategoricalColorDisplayProps) => {
    throw new Error("STUB");
};

export type ColorBreaksPanelProps = {
  colorBreaks: ColorBreak[] | ColorBreakOrdinal[] | null;
  colorUIConfig: ColorUI;
  dataset: KeplerTable | undefined;
  colorField: Field;
  isCustomBreaks: boolean;
  allBins: Bin[];
  filteredBins: Bin[];
  isFiltered: boolean;
  histogramDomain: number[];
  ordinalDomain: number[] | string[];
  setColorUI: SetColorUIFunc;
  onScaleChange: (v: string, visConfg?: Record<string, any>) => void;
  onApply: (e: React.MouseEvent) => void;
  onCancel: () => void;
};

ColorBreaksPanelFactory.deps = [CustomPaletteFactory, ColumnStatsChartFactory];

function ColorBreaksPanelFactory(
  CustomPalette: ReturnType<typeof CustomPaletteFactory>,
  ColumnStatsChart: ReturnType<typeof ColumnStatsChartFactory>
): React.FC<ColorBreaksPanelProps> {
    throw new Error("STUB");
}

export default ColorBreaksPanelFactory;
