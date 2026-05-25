// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import styled, {ThemeProvider, useTheme} from 'styled-components';

import {DEFAULT_MAPBOX_API_URL, NO_MAP_ID, EMPTY_MAPBOX_STYLE} from '@kepler.gl/constants';
import {FormattedMessage} from '@kepler.gl/localization';
import {Viewport, ExportVideo, Effect} from '@kepler.gl/types';
import {
  onViewPortChange,
  computeDeckEffects,
  patchDeckRendererForPostProcessing
} from '@kepler.gl/utils';
import {DeckShadowCompositingEffect} from '@kepler.gl/effects';
import {MapStyle} from '@kepler.gl/reducers';
import {UIStateActions, VisStateActions} from '@kepler.gl/actions';

import {StyledModalContent, InputLight} from '../common/styled-components';
import {Button, Icons} from '../common';
import ItemSelector from '../common/item-selector/item-selector';
import Slider from '../common/slider/slider';
import LoadingSpinner from '../common/loading-spinner';

import {
  getStaticMapProps,
  getBeforeLayerId,
  getHubbleDeckGlProps,
  getTimeRangeFilterKeyframes,
  getAnimatableFilters
} from './hubble-utils';
import {useFogHeightAnimation} from './fog-height-animation';

type HubbleModule = {
  ExportVideoPanelContainer: React.ComponentType<any>;
  KeplerUIContext: React.Context<any>;
};

let _hubbleModule: HubbleModule | null = null;
let _hubblePromise: Promise<HubbleModule> | null = null;

function loadHubble(): Promise<HubbleModule> {
  if (_hubbleModule) return Promise.resolve(_hubbleModule);
  if (_hubblePromise) return _hubblePromise;
  _hubblePromise = import('@hubble.gl/react').then(
    mod => {
          throw new Error("STUB");
      },
    err => {
        throw new Error("STUB");
    }
  );
  return _hubblePromise;
}

const DEFAULT_FILENAME = 'kepler.gl';

function ExportVideoModalTabsFactory() {
    throw new Error("STUB");
}

const StyledModalTab = styled.div`
  display: flex;
  border-bottom: 1px solid ${props => { throw new Error("STUB"); }};
  margin-bottom: 24px;
`;

const StyledTabItem = styled.div`
  padding: 8px 16px;
  cursor: pointer;
  font-size: 14px;
  color: ${props => { throw new Error("STUB"); }};
  border-bottom: 2px solid transparent;

  &.active {
    color: ${props => { throw new Error("STUB"); }};
    border-bottom: 2px solid ${props => { throw new Error("STUB"); }};
    font-weight: 500;
  }

  &:hover {
    color: ${props => { throw new Error("STUB"); }};
  }
`;

const LightItemSelector: React.FC<any> = props => { throw new Error("STUB"); };

const SLIDER_LIGHT_OVERRIDES = {
  sliderBarColor: '#A0A7B4',
  sliderBarBgd: '#D3D8E0',
  sliderBarHoverColor: '#939BA8',
  sliderHandleColor: '#F7F7F7',
  sliderHandleHoverColor: '#F7F7F7',
  sliderInactiveBorderColor: '#F7F7F7',
  sliderHandleTextColor: '#F7F7F7',
  sliderHandleShadow: '0 2px 4px 0 rgba(0,0,0,0.20)'
};

const LightSlider: React.FC<any> = props => {
    throw new Error("STUB");
};

const KEPLER_UI: {[key: string]: any} = {
  Button,
  Icons,
  Input: InputLight,
  ItemSelector: LightItemSelector,
  Slider: LightSlider,
  LoadingSpinner,
  ModalTabsFactory: ExportVideoModalTabsFactory
};

const StyledExportVideoModalContent = styled(StyledModalContent)`
  display: flex;
  flex-direction: column;
  grid-row-gap: 32px;
  overflow-x: hidden;
  overflow-y: auto;
  .export-video-panel {
    max-width: 100%;
    box-sizing: border-box;
  }
  .export-video-panel__body {
    grid-column-gap: 24px;
  }
  .data-ex-icons-play > path:last-child,
  .data-ex-icons-stop > path:last-child {
    fill: rgba(255, 255, 255, 0) !important;
    stroke: ${props => { throw new Error("STUB"); }};
    stroke-width: 3px;
  }
  .data-ex-icons-play > path:last-child:hover,
  .data-ex-icons-stop > path:last-child:hover {
    fill: ${props => { throw new Error("STUB"); }} !important;
  }
  #deck-canvas::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 20px;
    height: 20px;
    transform: translate(-50%, -50%);
    pointer-events: none;
    z-index: 1;
    background: linear-gradient(to right, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8))
        no-repeat center / 1px 100%,
      linear-gradient(to bottom, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)) no-repeat
        center / 100% 1px;
    filter: drop-shadow(0 0 2px rgba(0, 0, 0, 0.6));
  }
`;

export type VideoConfiguration = {
  mediaType?: string;
  cameraPreset?: string;
  fileName?: string;
  resolution?: string;
  durationMs?: number;
};

export interface ExportVideoModalProps {
  mapboxApiAccessToken: string;
  mapboxApiUrl?: string;
  mapState: any;
  mapStyle: MapStyle;
  visState: any;
  exportVideo: ExportVideo;
  containerW: number;
  visStateActions: typeof VisStateActions;
  uiStateActions: typeof UIStateActions;
  onClose: () => void;
}

const HUBBLE_PANEL_OVERHEAD = 2 * 32 + 24 + 280;
const EXPORT_VIDEO_MODAL_MAX_WIDTH = 1080;
const MODAL_HORIZONTAL_PADDING = 144;

const ExportVideoModalFactory = () => {
    throw new Error("STUB");
};

export default ExportVideoModalFactory;
