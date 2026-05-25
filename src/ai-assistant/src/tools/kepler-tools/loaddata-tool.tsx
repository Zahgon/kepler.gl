// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {useEffect} from 'react';
import {useDispatch} from 'react-redux';
import {extendedTool} from '@openassistant/utils';
import {z} from 'zod';
import {addDataToMap} from '@kepler.gl/actions';
import {Loader} from '@loaders.gl/loader-utils';
import {ProtoDataset} from '@kepler.gl/types';
import {readFileInBatches, processFileData, ProcessFileDataContent} from '@kepler.gl/processors';

export const loadData = extendedTool<
  // parameters of the tool
  z.ZodObject<{
    url: z.ZodString;
  }>,
  // return type of the tool
  ExecuteLoadDataResult['llmResult'],
  // additional data of the tool
  ExecuteLoadDataResult['additionalData'],
  // context of the tool
  LoadDataToolContext
>({
  description: `Load dataset from a URL in kepler.gl.`,
  parameters: z.object({
    url: z.string().describe('The URL or file path to load data from')
  }),
  execute: executeLoadData,
  context: {
    getLoaders: () => {
          throw new Error("STUB");
      }
  },
  component: LoadDataToolComponent
});

export type LoadDataTool = typeof loadData;

type ExecuteLoadDataResult = {
  llmResult: {
    success: boolean;
    url: string;
    details?: string;
    dataInfo?: object;
    instruction?: string;
  };
  additionalData?: {
    parsedData: ProtoDataset[];
  };
};

type LoadDataToolContext = {
  getLoaders: () => {
    loaders?: Loader[];
    loadOptions?: object;
  };
};

function isLoadDataContext(context: any): context is LoadDataToolContext {
    throw new Error("STUB");
}

async function executeLoadData({url}, options): Promise<ExecuteLoadDataResult> {
    throw new Error("STUB");
}

export function LoadDataToolComponent({parsedData}) {
    throw new Error("STUB");
}
