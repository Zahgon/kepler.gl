// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {useEffect, useState} from 'react';

import {TileJSON} from '@loaders.gl/mvt';
import {PMTilesSource, PMTilesMetadata} from '@loaders.gl/pmtiles';

import {RemoteTileFormat} from '@kepler.gl/constants';
import {getMVTMetadata, VectorTileMetadata, getFieldsFromTile} from '@kepler.gl/table';

type FetchVectorTileMetadataProps = {
  metadataUrl: string | null;
  tilesetUrl: string | null;
  remoteTileFormat: RemoteTileFormat;
  process?: (json: PMTilesMetadata | TileJSON) => VectorTileMetadata | Error | null;
};

const DEFAULT_PROCESS_FUNCTION = (json: PMTilesMetadata | TileJSON): VectorTileMetadata => {
    throw new Error("STUB");
};

type FetchVectorTileMetadataReturn = {
  data: VectorTileMetadata | null;
  loading: boolean;
  error: Error | null;
};

/** Hook to fetch and return mvt or pmtiles metadata. */
export default function useFetchVectorTileMetadata({
  remoteTileFormat,
  tilesetUrl,
  metadataUrl,
  process = DEFAULT_PROCESS_FUNCTION
}: FetchVectorTileMetadataProps): FetchVectorTileMetadataReturn {
  const [error, setError] = useState<Error | null>(null);
  const [data, setData] = useState<VectorTileMetadata | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
      throw new Error("STUB");
  }, [metadataUrl, tilesetUrl, remoteTileFormat, setError, setData, process]);

  return {data, loading, error};
}
