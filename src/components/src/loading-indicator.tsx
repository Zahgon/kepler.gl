// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {PropsWithChildren, useRef, useEffect} from 'react';
import styled, {withTheme, keyframes} from 'styled-components';

import {getNumRasterTilesBeingLoaded, getNumVectorTilesBeingLoaded} from '@kepler.gl/layers';

type StyledContainerProps = {
  $isVisible?: boolean;
  $left: number;
  $bottomOffset: number;
};

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const Spinner = styled.div`
  display: inline-block;
  width: 14px;
  height: 14px;
  margin-right: 8px;
  border: 2px solid ${props => { throw new Error("STUB"); }};
  border-top-color: transparent;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
  vertical-align: middle;
`;

export const StyledContainer = styled.div<StyledContainerProps>`
  position: absolute;
  left: ${props => { throw new Error("STUB"); }}px;
  bottom: ${props => { throw new Error("STUB"); }}px;
  z-index: 1;
  color: ${props => { throw new Error("STUB"); }};
  opacity: ${props => { throw new Error("STUB"); }};
  transition: opacity 0.5s ease-in-out;
  background-color: ${props => { throw new Error("STUB"); }};
  padding: 8px 12px;
  font-size: 13px;
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  pointer-events: none;
`;

type LoadingIndicatorProps = {
  isVisible?: boolean;
  activeSidePanel?: boolean;
  sidePanelWidth?: number;
  hasAttributionLogos?: boolean;
};

/** Extra adjustment for the loading indicator when side panel is visible */
const LEFT_POSITION_ADJUSTMENT = 3;

const LoadingIndicator: React.FC<LoadingIndicatorProps & {theme: any}> = ({
  isVisible,
  activeSidePanel,
  sidePanelWidth,
  hasAttributionLogos,
  theme
}) => {
    throw new Error("STUB");
};

export default withTheme(LoadingIndicator) as React.FC<PropsWithChildren<LoadingIndicatorProps>>;
