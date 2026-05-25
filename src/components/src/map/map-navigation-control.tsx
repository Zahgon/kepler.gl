// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useContext, useMemo} from 'react';
import styled, {useTheme} from 'styled-components';
import {MapViewStateContext, MapViewStateContextType} from '../map-view-state-context';
import {MapControlButton} from '../common/styled-components';
import {MapState} from '@kepler.gl/types';
import {MapStateActions} from '@kepler.gl/actions';
import {getApplicationConfig} from '@kepler.gl/utils';

export type MapNavigationControlProps = {
  mapState: MapState;
  mapIndex: number;
  mapStateActions: typeof MapStateActions;
};

const StyledMapNavigationControl = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: column;
  align-items: flex-end;
  margin-top: 12px;
`;

const NavButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  overflow: hidden;
  box-shadow: 0 6px 12px 0 rgba(0, 0, 0, 0.16);
`;

interface NavButtonProps {
  $isFirst?: boolean;
}

const NavButton = styled(MapControlButton)<NavButtonProps>`
  box-shadow: none;
  border-top: ${props => { throw new Error("STUB"); }};
`;

MapNavigationControlFactory.deps = [];

export default function MapNavigationControlFactory() {
    throw new Error("STUB");
}
