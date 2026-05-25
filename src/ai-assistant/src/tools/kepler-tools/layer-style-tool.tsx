// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

// This file is used to call the LAYER_VISUAL_CHANNEL_CHANGE to update the layer style

import {useEffect} from 'react';
import {extendedTool} from '@openassistant/utils';
import {layerVisualChannelConfigChange} from '@kepler.gl/actions';
import {Layer, LayerBaseConfig} from '@kepler.gl/layers';
import {LayerVisConfig} from '@kepler.gl/types';
import {z} from 'zod';
import {useDispatch} from 'react-redux';

function UpdateLayerColorToolComponent({layer, newConfig, channel, newVisConfig}) {
    throw new Error("STUB");
}

/**
 * Update the color of a layer
 * NOTE: this tool should be updated to updateLayerStyle including color, size, opacity, etc.
 */
export const updateLayerColor = extendedTool({
  description: 'Update the color of a layer',
  parameters: z.object({
    layerId: z.string(),
    numberOfColors: z.number(),
    customColors: z
      .array(z.string())
      .describe(
        'An array of hex color values. Please try to generate colors from user description like: van gogh starry night, water color etc.'
      )
  }),
  execute: executeUpdateLayerColor,
  context: {
    getLayers: () => {
          throw new Error("STUB");
      },
    layerVisualChannelConfigChange: () => {
        throw new Error("STUB");
    }
  },
  component: UpdateLayerColorToolComponent
});

type UpdateLayerColorArgs = {
  layerId: string;
  numberOfColors: number;
  customColors: string[];
};

function isUpdateLayerColorArgs(args: any): args is UpdateLayerColorArgs {
    throw new Error("STUB");
}

type UpdateLayerColorFunctionContext = {
  getLayers: () => Layer[];
};

function isUpdateLayerColorFunctionContext(
  context: any
): context is UpdateLayerColorFunctionContext {
    throw new Error("STUB");
}

type ExecuteUpdateLayerColorResult = {
  llmResult: {
    success: boolean;
    details?: string;
    error?: string;
    instruction?: string;
  };
  additionalData?: {
    layerId: string;
    layer: Layer;
    newConfig: Partial<LayerBaseConfig>;
    channel: string;
    newVisConfig: Partial<LayerVisConfig>;
  };
};

async function executeUpdateLayerColor(args, options): Promise<ExecuteUpdateLayerColorResult> {
    throw new Error("STUB");
}
