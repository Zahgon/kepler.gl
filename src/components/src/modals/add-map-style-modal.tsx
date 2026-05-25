// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useRef, useState, useEffect, useCallback} from 'react';
import classnames from 'classnames';
import styled from 'styled-components';
import {Map as MapboxLegacyMap, MapInstance, MapRef} from 'react-map-gl/mapbox-legacy';
import {Map as MaplibreMap} from '@vis.gl/react-maplibre';
import {
  StyledModalContent,
  InputLight,
  StyledMapContainer,
  StyledModalVerticalPanel,
  StyledModalSection
} from '../common/styled-components';
import {media} from '@kepler.gl/styles';

// Utils
import {getApplicationConfig, getBaseMapLibrary, transformRequest} from '@kepler.gl/utils';
import {injectIntl, IntlShape} from 'react-intl';
import {FormattedMessage} from '@kepler.gl/localization';
import {NO_BASEMAP_ICON, MAP_LIB_OPTIONS} from '@kepler.gl/constants';
import {InputStyle, MapState} from '@kepler.gl/types';
import {ActionHandler, inputMapStyle, loadCustomMapStyle} from '@kepler.gl/actions';

const MapH = 190;
const MapW = 264;
const ErrorMsg = {
  styleError:
    'Failed to load map style, make sure it is published. For private style, paste in your access token.'
};

const PreviewMap = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-left: 116px;
  flex-shrink: 0;

  .preview-title {
    font-weight: 500;
    font-size: 10px;
    padding: 8px 0px;
  }

  .preview-title.error {
    color: ${props => { throw new Error("STUB"); }};
    max-width: 250px;
  }

  ${media.portable`
    margin-left: 32px;
  `};

  ${media.palm`
    margin-left: unset;
    .preview-title {
      margin-top: 0px;
    }
  `};
`;

const StyledPreviewImage = styled.div`
  background: ${props => { throw new Error("STUB"); }};
  border-radius: 4px;
  box-shadow: 0 8px 16px 0 rgba(0, 0, 0, 0.18);
  width: ${MapW}px;
  height: ${MapH}px;
  position: relative;

  .preview-image-placeholder {
    position: absolute;
    top: 0;
    left: 0;
  }

  .preview-image-spinner {
    position: absolute;
    left: calc(50% - 25px);
    top: calc(50% - 25px);
  }
`;

const InlineLink = styled.a`
  font-weight: 500;

  &:hover {
    cursor: pointer;
  }
`;

const nop = () => {
    throw new Error("STUB");
};

interface AddMapStyleModalProps {
  inputMapStyle: ActionHandler<typeof inputMapStyle>;
  inputStyle: InputStyle;
  loadCustomMapStyle: ActionHandler<typeof loadCustomMapStyle>;
  mapboxApiAccessToken: string;
  mapboxApiUrl?: string;
  transformRequest?: (mapboxKey: string) => (
    url: string,
    resourceType: string
  ) => {
    url: string;
  };
  mapState: MapState;
  intl: IntlShape;
}

function AddMapStyleModalFactory() {
    throw new Error("STUB");
}

export default AddMapStyleModalFactory;
