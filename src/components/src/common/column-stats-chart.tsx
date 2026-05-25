// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {format as d3Format} from 'd3-format';
import {scaleLinear} from 'd3-scale';
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import styled from 'styled-components';

import {KeplerTable} from '@kepler.gl/table';
import {Bin, Field} from '@kepler.gl/types';
import {
  ColorBreak,
  ColorBreakOrdinal,
  isNumber,
  isNumericColorBreaks,
  useDimensions
} from '@kepler.gl/utils';

import ColorPalette from '../side-panel/layer-panel/color-palette';
import HistogramPlotFactory, {HISTOGRAM_MASK_MODE} from './histogram-plot';
import LoadingSpinner from './loading-spinner';

export const HISTOGRAM_WIDTH = 210;
export const HISTOGRAM_HEIGHT = 80;
const HISTOGRAM_MARGIN = {top: 10, bottom: 8, left: 10, right: 20};
const COLOR_CHART_TICK_WRAPPER_HEIGHT = 10;
const COLOR_CHART_TICK_HEIGHT = 8;
const COLOR_CHART_TICK_WIDTH = 4;
const COLOR_CHART_TICK_BORDER_COLOR = '#999999';

const StyledContainer = styled.div.attrs({
  className: 'color-chart-loading'
})`
  height: ${HISTOGRAM_HEIGHT}px;
`;

// height 142 = 18 + 110 + 10
const ColorChartContainer = styled.div.attrs({
  className: 'color-chart-container'
})`
  margin-top: 8px;
`;

const ColorChartHeaderWrapper = styled.div.attrs({
  className: 'color-chart-header'
})`
  display: flex;
  justify-content: space-around;
  color: ${props => { throw new Error("STUB"); }};
  margin-left: ${HISTOGRAM_MARGIN.left}px;
  margin-right: ${HISTOGRAM_MARGIN.right}px;
  font-size: 9px;
`;

const ColorChartHeaderItem = styled.div`
  width: 33%;
  overflow: hidden;
  white-space: nowrap;
`;

const ColorChartWrapper = styled.div.attrs({
  className: 'color-chart-wrapper'
})`
  position: relative;
  height: ${HISTOGRAM_HEIGHT + 30}px;
`;

const ColorPaletteWrapper = styled.div.attrs({
  className: 'color-chart-palette'
})`
  position: absolute;
  margin-top: ${HISTOGRAM_MARGIN.top}px;
  margin-left: ${HISTOGRAM_MARGIN.left}px;
  margin-right: ${HISTOGRAM_MARGIN.right}px;
`;

const HistogramWrapper = styled.div.attrs({
  className: 'color-chart-histogram'
})`
  position: absolute;
`;

const ColorChartTickContainer = styled.div.attrs({
  className: 'color-chart-tick-container'
})`
  height: ${COLOR_CHART_TICK_WRAPPER_HEIGHT}px;
  position: relative;
  margin-left: ${HISTOGRAM_MARGIN.left}px;
  margin-right: ${HISTOGRAM_MARGIN.right}px;
`;

export const ColorChartHeader = ({minVal, meanVal, maxVal}) => {
    throw new Error("STUB");
};

export type ColorChartTickProps = {
  colors: string[];
  positions: number[];
  onTickMoving: (positions: number[], dragTick: number) => void;
  onTickChanged: () => void;
  histogramWidth: number;
};

export const ColorChartTick: React.FC<ColorChartTickProps> = ({
  colors,
  positions,
  histogramWidth,
  onTickMoving,
  onTickChanged
}) => {
    throw new Error("STUB");
};

// only for numetic field
ColumnStatsChartFactory.deps = [HistogramPlotFactory];

export type ColumnStatsChartWLoadingProps = {
  colorField: Field;
  dataset: KeplerTable;
  colorBreaks: ColorBreak[] | ColorBreakOrdinal[] | null;
  allBins: Bin[];
  filteredBins: Bin[];
  isFiltered: boolean;
  histogramDomain: number[];
  onChangedUpdater: (ticks: ColorBreak[]) => void;
};

export type ColumnStatsChartProps = {
  allBins: Bin[];
  filteredBins: Bin[];
  isFiltered: boolean;
  histogramDomain: number[];
  colorBreaks: ColorBreak[];
  onChangedUpdater: (ticks: ColorBreak[]) => void;
};
function ColumnStatsChartFactory(
  HistogramPlot: ReturnType<typeof HistogramPlotFactory>
): React.FC<ColumnStatsChartWLoadingProps> {
    throw new Error("STUB");
}

export default ColumnStatsChartFactory;
