// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useEffect, useState} from 'react';
import styled from 'styled-components';
import {WMSCapabilities} from '@loaders.gl/wms';

import {validateUrl} from '@kepler.gl/common-utils';
import {DatasetType, REMOTE_TILE, RemoteTileFormat, WMSDatasetMetadata} from '@kepler.gl/constants';
import {getWMSCapabilities, wmsCapabilitiesToDatasetMetadata} from '@kepler.gl/table';
import {getApplicationConfig} from '@kepler.gl/utils';

import {MetaResponse} from './common';
import {InputLight} from '../../common';

const TilesetInputContainer = styled.div`
  display: grid;
  grid-template-rows: repeat(3, auto);
  row-gap: 18px;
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

const WMS_EXAMPLES = [
  {
    label: 'OSM',
    name: 'OpenStreetMap WMS',
    url: 'https://ows.terrestris.de/osm/service'
  },
  {
    label: 'NOAA Radar',
    name: 'NOAA CONUS Radar',
    url: 'https://opengeo.ncep.noaa.gov/geoserver/conus/conus_cref_qcd/ows'
  },
  {
    label: 'NASA GIBS',
    name: 'NASA GIBS',
    url: 'https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi'
  }
];

type WMSTileFormProps = {
  setResponse: (response: MetaResponse) => void;
};

type WMSData = {
  metadata: WMSCapabilities | null;
  layers: WMSDatasetMetadata['layers'];
  version: string;
};

const TilesetWMSForm: React.FC<WMSTileFormProps> = ({setResponse}) => {
    throw new Error("STUB");
};

export default TilesetWMSForm;
