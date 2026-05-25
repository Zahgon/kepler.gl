// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {useEffect} from 'react';
import {useDispatch} from 'react-redux';
import {processFileData} from '@kepler.gl/processors';
import {addDataToMap} from '@kepler.gl/actions';
import {ProtoDataset} from '@kepler.gl/types';
import {FeatureCollection} from 'geojson';
import {extendedTool, ToolCache, generateId} from '@openassistant/utils';
import {z} from 'zod';

export const saveToolResults = extendedTool({
  description:
    'Save tool results to kepler.gl. The tool includes: buffer, zipcode, county, state, isochrone, thiessenPolygons, mst, cartogram, etc.',
  parameters: z.object({
    datasetNames: z.array(z.string()).describe('The names of the datasets created by tools.')
  }),
  execute: async (args: {datasetNames: string[]}) => {
      throw new Error("STUB");
  },
  component: SaveDataToMapToolComponent
});

export function SaveDataToMapToolComponent({parsedData}: {parsedData: ProtoDataset[]}) {
    throw new Error("STUB");
}
