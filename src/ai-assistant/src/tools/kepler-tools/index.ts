// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {VisState} from '@kepler.gl/schemas';

import {basemap} from './basemap-tool';
import {addLayer, AddLayerTool} from './layer-creation-tool';
import {updateLayerColor} from './layer-style-tool';
import {loadData, LoadDataTool, LoadDataToolComponent} from './loaddata-tool';
import {mapBoundary} from './boundary-tool';
import {saveToolResults} from './save-data-tool';
import {AiAssistantState} from '../../reducers';

export function getKeplerTools(visState: VisState, aiAssistant: AiAssistantState) {
    throw new Error("STUB");
}
