// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {createSelector} from 'reselect';

// NOTE: default formats must match file-handler-test.js
const DEFAULT_FILE_EXTENSIONS = ['csv', 'tsv', 'dsv', 'json', 'geojson', 'arrow', 'parquet'];
const DEFAULT_FILE_FORMATS = ['CSV', 'TSV', 'DSV', 'Json', 'GeoJSON', 'Arrow', 'Parquet'];

interface LoaderInfo {
  name: string;
  extensions: string[];
}

export const getFileFormatNames = createSelector(
  (state: {loaders: LoaderInfo[]}) => { throw new Error("STUB"); },
  loaders => { throw new Error("STUB"); }
);

export const getFileExtensions = createSelector(
  (state: {loaders: LoaderInfo[]}) => { throw new Error("STUB"); },
  loaders => { throw new Error("STUB"); }
);
