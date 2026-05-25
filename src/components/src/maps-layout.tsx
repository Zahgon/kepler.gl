// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import styled from 'styled-components';
import React from 'react';

import {MapState} from '@kepler.gl/types';

import {MapViewStateContextProvider} from './map-view-state-context';

const Outer = styled.div`
  position: relative;
  display: flex;
  width: 100%;
  height: 100%;
`;

MapsLayoutFactory.deps = [];

interface MapsLayoutProps {
  mapState: MapState;
  className?: string;
  children?: React.ReactNode;
}

export default function MapsLayoutFactory(): React.ComponentType<MapsLayoutProps> {
    throw new Error("STUB");
}
