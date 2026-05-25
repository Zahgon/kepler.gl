// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {DEFAULT_MAP_STYLES} from '@kepler.gl/constants';
import {mapStyleChange} from '@kepler.gl/actions';
import {extendedTool} from '@openassistant/utils';
import {z} from 'zod';
import {useEffect} from 'react';
import {useDispatch} from 'react-redux';

export const basemap = extendedTool({
  description: 'change basemap',
  parameters: z.object({
    styleType: z.enum([
      'no_map',
      'dark-matter',
      'positron',
      'voyager',
      'satellite',
      'dark',
      'light',
      'muted',
      'muted_night'
    ])
  }),
  execute: executeBasemap,
  component: BasemapToolComponent
});

export type BasemapTool = typeof basemap;

type ExecuteBasemapResult = {
  llmResult: {
    success: boolean;
    styleType: string;
    details?: string;
    instruction?: string;
  };
  additionalData?: {
    styleType: string;
  };
};

async function executeBasemap({styleType}): Promise<ExecuteBasemapResult> {
    throw new Error("STUB");
}

export function BasemapToolComponent({styleType}) {
    throw new Error("STUB");
}
