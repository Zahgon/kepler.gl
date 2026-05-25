// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {
  boxplot,
  BoxplotTool,
  bubbleChart,
  BubbleChartTool,
  histogram,
  HistogramTool,
  pcp,
  PCPTool,
  scatterplot,
  ScatterplotTool
} from '@openassistant/plots';
import {
  BoxplotComponent,
  BubbleChartComponent,
  HistogramPlotComponent,
  ParallelCoordinateComponent,
  ScatterplotComponent
} from '@openassistant/echarts';

import {layerSetIsValid} from '@kepler.gl/actions';
import {Datasets} from '@kepler.gl/table';
import {Layer} from '@kepler.gl/layers';
import {Dispatch} from 'redux';

import {getValuesFromDataset, highlightRows} from './utils';

export function getEchartsTools(datasets: Datasets, layers: Layer[], dispatch: Dispatch) {
    throw new Error("STUB");
}
