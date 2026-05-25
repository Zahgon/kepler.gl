// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import {Datasets} from '@kepler.gl/table';
import {Layer} from '@kepler.gl/layers';
import {
  getDuckDB,
  localQuery,
  LocalQueryTool,
  mergeTables,
  MergeTablesTool
} from '@openassistant/duckdb';
import {QueryDuckDBComponent, QueryDuckDBOutputData} from '@openassistant/tables';
import {ToolCache} from '@openassistant/utils';

import {getValuesFromDataset} from './utils';
import {TableToolComponent} from './kepler-tools/table-tool';

export function getQueryTool(datasets: Datasets, layers: Layer[]) {
    throw new Error("STUB");
}
