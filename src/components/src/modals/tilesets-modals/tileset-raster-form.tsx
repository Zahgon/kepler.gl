// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useEffect, useState} from 'react';
import styled from 'styled-components';

import {PMTilesMetadata} from '@loaders.gl/pmtiles';

import {isPMTilesUrl, validateUrl} from '@kepler.gl/common-utils';
import {DatasetType, RasterTileType, PMTilesType} from '@kepler.gl/constants';
import {JsonObjectOrArray} from '@kepler.gl/types';
import {parseRasterMetadata, parseVectorMetadata} from '@kepler.gl/table';
import {getApplicationConfig} from '@kepler.gl/utils';

import {default as useFetchJson} from '../../hooks/use-fetch-raster-tile-metadata';
import {DatasetCreationAttributes, MetaResponse} from './common';
import {InputLight} from '../../common';
import {Help} from '../../common/icons';

const TilesetInputContainer = styled.div`
  display: grid;
  grid-template-rows: repeat(3, 1fr);
  row-gap: 0px;
  font-size: 12px;
`;

const TilesetInputDescription = styled.div`
  text-align: center;
  color: ${props => { throw new Error("STUB"); }};
  font-size: 11px;
`;

const ExampleUrlsContainer = styled.div`
  text-align: left;
  color: ${props => { throw new Error("STUB"); }};
  font-size: 11px;
`;

const ExampleTabs = styled.div`
  display: flex;
  gap: 6px;
  margin-top: 6px;
  margin-bottom: 6px;
  flex-wrap: wrap;
`;

const ExampleTab = styled.div<{active: boolean}>`
  padding: 3px 8px;
  border-radius: 3px;
  cursor: pointer;
  font-size: 11px;
  white-space: nowrap;
  background: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  border: 1px solid ${props => { throw new Error("STUB"); }};

  &:hover {
    background: ${props => { throw new Error("STUB"); }};
  }
`;

const ExampleUrl = styled.div`
  word-break: break-all;
  cursor: pointer;
  color: ${props => { throw new Error("STUB"); }};
  font-size: 11px;

  &:hover {
    color: ${props => { throw new Error("STUB"); }};
  }
`;

const LabelRow = styled.div`
  display: flex;
  align-items: center;
`;

export type RasterTilesetMeta = {
  name: string;
  metadataUrl: string;
  rasterTileServerUrls?: string[];
};

export function getDatasetAttributesFromRasterTile({
  name,
  metadataUrl,
  rasterTileServerUrls
}: RasterTilesetMeta): DatasetCreationAttributes {
  const appConfig = getApplicationConfig();
  return {
    name,
    type: DatasetType.RASTER_TILE,
    metadata: {
      metadataUrl,
      ...(rasterTileServerUrls ? {rasterTileServerUrls} : {}),
      // Persist raster server-related application config with the layer
      rasterServerUseLatestTitiler: appConfig.rasterServerUseLatestTitiler,
      rasterServerSupportsElevation: appConfig.rasterServerSupportsElevation,
      rasterServerMaxRetries: appConfig.rasterServerMaxRetries,
      rasterServerRetryDelay: appConfig.rasterServerRetryDelay,
      rasterServerServerErrorsToRetry: appConfig.rasterServerServerErrorsToRetry,
      rasterServerMaxPerServerRequests: appConfig.rasterServerMaxPerServerRequests
    }
  };
}

type RasterTileFormProps = {
  setResponse: (response: MetaResponse) => void;
};

const InfoIconLink = styled.a`
  margin-left: 4px;
  color: ${props => { throw new Error("STUB"); }};
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  line-height: 0;
  vertical-align: middle;
  opacity: 0.7;

  &:hover {
    opacity: 1;
  }

  svg {
    display: block;
  }
`;

const RASTER_TILE_DOCUMENTATION_URL =
  'https://docs.kepler.gl/docs/user-guides/c-types-of-layers/n-raster-tile-layer';

const TITILER_BASE_URL = 'https://titiler.xyz';

function isCOGUrl(url: string): boolean {
  if (!url) return false;
  try {
    const pathname = new URL(url).pathname.toLowerCase().replace(/\/+$/, '');
    return pathname.endsWith('.tif') || pathname.endsWith('.tiff');
  } catch {
    const cleaned = url.trim().toLowerCase().split(/[?#]/)[0].replace(/\/+$/, '');
    return cleaned.endsWith('.tif') || cleaned.endsWith('.tiff');
  }
}

function getCOGMetadataUrl(cogUrl: string): string {
  return `${TITILER_BASE_URL}/cog/stac?url=${encodeURIComponent(cogUrl)}`;
}

const RASTER_TILE_EXAMPLES = [
  {
    label: 'COG',
    name: 'Africa Farms',
    url: 'https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/36/Q/WD/2020/7/S2A_36QWD_20200701_0_L2A/TCI.tif'
  },
  {
    label: 'PMTiles',
    name: 'Mt Whitney',
    url: 'https://pmtiles.io/usgs-mt-whitney-8-15-webp-512.pmtiles'
  },
  {
    label: 'PMTiles',
    name: 'Swiss Historical',
    url: 'https://public-bucket-for-tests.s3.us-east-1.amazonaws.com/historic-swis-18xx.pmtiles'
  },
  {
    label: 'STAC Collection',
    name: 'Sentinel-2 L1C',
    url: 'https://earth-search.aws.element84.com/v1/collections/sentinel-2-l1c'
  }
];

const parseMetadataAllowCollections = (
  metadata: JsonObjectOrArray | PMTilesMetadata,
  {metadataUrl, rasterTileType}: {metadataUrl: string; rasterTileType: RasterTileType}
) => {
    throw new Error("STUB");
};

const RasterTileForm: React.FC<RasterTileFormProps> = ({setResponse}) => {
    throw new Error("STUB");
};

export default RasterTileForm;
