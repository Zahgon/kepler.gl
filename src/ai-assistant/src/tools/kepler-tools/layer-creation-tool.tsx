// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {useDispatch} from 'react-redux';
import {LayerClasses} from '@kepler.gl/layers';
import KeplerTable, {Datasets} from '@kepler.gl/table';
import {findDefaultLayer} from '@kepler.gl/reducers';
import {addLayer as addLayerAction} from '@kepler.gl/actions';
import {extendedTool, generateId} from '@openassistant/utils';
import {z} from 'zod';
import {useEffect} from 'react';

export const addLayer = extendedTool<
  // parameters
  z.ZodObject<{
    datasetName: z.ZodString;
    latitudeColumn: z.ZodOptional<z.ZodString>;
    longitudeColumn: z.ZodOptional<z.ZodString>;
    layerType: z.ZodEnum<
      [
        'point',
        'arc',
        'line',
        'grid',
        'hexagon',
        'geojson',
        'cluster',
        'heatmap',
        'h3',
        'trip',
        's2'
      ]
    >;
    colorBy: z.ZodOptional<z.ZodString>;
    colorType: z.ZodOptional<z.ZodEnum<['breaks', 'unique']>>;
    colorMap: z.ZodOptional<
      z.ZodArray<
        z.ZodObject<{
          value: z.ZodUnion<[z.ZodString, z.ZodNumber, z.ZodNull]>;
          color: z.ZodString;
        }>
      >
    >;
  }>,
  // return type
  ExecuteAddLayerResult['llmResult'],
  // additional data
  ExecuteAddLayerResult['additionalData'],
  // context
  AddLayerFunctionContext
>({
  description: `Add a kepler.gl map layer from a dataset.
You can create basic map layer without color styling, or enhanced map layer with color visualization.

For basic maps:
- Simply use datasetName, geometryColumn (if needed), latitudeColumn/longitudeColumn (for point maps), and mapType
- Omit color-related parameters for simple visualization

For colored maps:
- If user requests color visualization, use available columns in the dataset
- Use dataClassify tool to classify data into bins or unique values when needed
- If dataClassify tool returns a list of k breaks
  a. For a list of k break values, you must create k+1 entries in the colorMap, with the last value being null.
  b. For example: for breaks = [0, 3, 10], the colorMap could be [{value: 0, color: '##fff7bc', label: '< 0'}, {value: 3, color: '#fec44f', label: '[0-3)'}, {value: null, color: '#d95f0e', label: '>= 3'}]
- If dataClassify tool returns a list of k unique values
  a. There should be k colors in the colorMap. For example: for uniqueValues = ['a', 'b', 'c'], the colorMap could be [{value: 'a', color: '#1b9e77'}, {value: 'b', color: '#d95f02'}, {value: 'c', color: '#7570b3'}]
- Generate colorBrewer colors automatically if user doesn't specify colors

For geojson datasets:
- Use geometryColumn: '_geojson' and mapType: 'geojson' even for point collections
`,
  parameters: z.object({
    datasetName: z
      .string()
      .describe('The name of the dataset. Note: please do NOT use the datasetId.'),
    latitudeColumn: z.string().optional(),
    longitudeColumn: z.string().optional(),
    layerName: z
      .string()
      .optional()
      .describe('If possible, generate a name for the layer based on the context.'),
    layerType: z.enum([
      'point',
      'arc',
      'line',
      'grid',
      'hexagon',
      'geojson',
      'cluster',
      'heatmap',
      'h3',
      'trip',
      's2'
    ]),
    colorBy: z.string().optional(),
    colorType: z.enum(['breaks', 'unique']).optional(),
    colorMap: z
      .array(
        z.object({
          value: z.union([z.string(), z.number(), z.null()]),
          color: z.string()
        })
      )
      .optional()
  }),
  execute: executeAddLayer,
  component: AddLayerToolComponent
});

export type AddLayerTool = typeof addLayer;

type AddLayerArgs = {
  datasetName: string;
  layerName?: string;
  layerType: string;
  latitudeColumn?: string;
  longitudeColumn?: string;
  colorBy?: string;
  colorType?: string;
  colorMap?: Array<{value: string | number | null; color: string; label?: string}>;
};

function isAddLayerArgs(args: any): args is AddLayerArgs {
    throw new Error("STUB");
}

type AddLayerFunctionContext = {
  getDatasets: () => Datasets;
};

function isAddLayerFunctionContext(context: any): context is AddLayerFunctionContext {
    throw new Error("STUB");
}

type ExecuteAddLayerResult = {
  llmResult: {
    success: boolean;
    layer?: string;
    details?: string;
    error?: string;
    instruction?: string;
  };
  additionalData?: {
    layer: object;
    datasetId: string;
  };
};

async function executeAddLayer(args, options): Promise<ExecuteAddLayerResult> {
    throw new Error("STUB");
}

export function guessDefaultLayer(dataset: KeplerTable, layerType: string) {
    throw new Error("STUB");
}

export function AddLayerToolComponent({layer, datasetId}) {
    throw new Error("STUB");
}
