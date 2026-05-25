// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  dataClassify,
  DataClassifyTool,
  spatialWeights,
  SpatialWeightsTool,
  globalMoran,
  GlobalMoranTool,
  spatialRegression,
  SpatialRegressionTool,
  lisa,
  LisaTool,
  spatialJoin,
  SpatialJoinTool,
  spatialFilter,
  buffer,
  BufferTool,
  centroid,
  CentroidTool,
  dissolve,
  DissolveTool,
  length,
  area,
  perimeter,
  grid,
  GridTool,
  standardizeVariable,
  StandardizeVariableTool,
  thiessenPolygons,
  ThiessenPolygonsTool,
  minimumSpanningTree,
  MinimumSpanningTreeTool,
  cartogram,
  CartogramTool,
  rate,
  RateTool
} from '@openassistant/geoda';
import {
  getUsStateGeojson,
  getUsCountyGeojson,
  getUsZipcodeGeojson,
  queryUSZipcodes,
  geocoding,
  routing,
  isochrone,
  IsochroneTool,
  RoutingTool,
  roads,
  GetUsStateGeojsonTool,
  GetUsCountyGeojsonTool,
  GetUsZipcodeGeojsonTool
} from '@openassistant/osm';
import {
  SpatialJoinComponent,
  DataTableComponent,
  DataTableComponentProps
} from '@openassistant/tables';
import {ToolCache} from '@openassistant/utils';
import {Datasets} from '@kepler.gl/table';
import {Layer} from '@kepler.gl/layers';
import {addDataToMap} from '@kepler.gl/actions';

import {LisaToolComponent} from './lisa-tool';
import {appendColumnsToDataset, getGeometriesFromDataset, getValuesFromDataset} from './utils';
import {AiAssistantState} from '../reducers';
import {State} from '../components/ai-assistant-manager';

export function getGeoTools(
  aiAssistant: AiAssistantState,
  datasets: Datasets,
  layers: Layer[],
  layerData: any[]
) {
    throw new Error("STUB");
}

/**
 * Customize the DataTableComponent for StandardizeVariableTool and RateTool
 */
function CustomDataTableComponent(props: DataTableComponentProps) {
    throw new Error("STUB");
}
