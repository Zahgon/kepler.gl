// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {fetch} from 'global';
import {useEffect, useState} from 'react';

import {PMTilesSource, PMTilesMetadata} from '@loaders.gl/pmtiles';

import {VectorTileMetadata} from '@kepler.gl/table';
import {JsonObjectOrArray, StacTypes} from '@kepler.gl/types';
import {RasterTileType} from '@kepler.gl/constants';

type RasterMetadataResponse = VectorTileMetadata | StacTypes.CompleteSTACObject | null;

export type FetchJsonProps = {
  url: string | null;
  rasterTileType: RasterTileType;
  options?: JsonObjectOrArray;
  process: (
    json: PMTilesMetadata | JsonObjectOrArray,
    options: {metadataUrl: string; rasterTileType: RasterTileType}
  ) => RasterMetadataResponse | Error;
};

export type UseFetchJsonReturn = {
  data: RasterMetadataResponse;
  loading: boolean;
  error: Error | null;
};

export default function useFetchJson({
  url,
  rasterTileType,
  options,
  process
}: FetchJsonProps): UseFetchJsonReturn {
  const [error, setError] = useState<Error | null>(null);
  const [data, setData] = useState<RasterMetadataResponse>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
      throw new Error("STUB");
  }, [url, rasterTileType, options, process]);

  return {data, loading, error};
}
