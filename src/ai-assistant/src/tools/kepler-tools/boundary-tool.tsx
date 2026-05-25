// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {extendedTool} from '@openassistant/utils';
import {z} from 'zod';

type MapBoundaryContext = {
  getMapBoundary: () => {
    nw: [number, number];
    se: [number, number];
  };
};

function isMapBoundaryContext(context: unknown): context is MapBoundaryContext {
  return typeof context === 'object' && context !== null && 'getMapBoundary' in context;
}

export const mapBoundary = extendedTool({
  description:
    'Get the boundary of the map. Northwest and Southeast coordinates in [longitude, latitude] format.',
  parameters: z.object({}),
  execute: async (args, options) => {
      throw new Error("STUB");
  },
  context: {
    getMapBoundary: () => {
          throw new Error("STUB");
      }
  }
});
