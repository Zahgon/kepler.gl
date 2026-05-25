// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback} from 'react';
import styled from 'styled-components';
import {FormattedMessage} from '@kepler.gl/localization';
import {CenterFlexbox, IconRoundSmall} from '../common/styled-components';
import {Close, Pin} from '../common/icons';
import Switch from '../common/switch';
import {MapState} from '@kepler.gl/types';
import {ActionHandler, toggleSplitMapViewport} from '@kepler.gl/actions';
import classNames from 'classnames';

const StyledMapControlPanel = styled.div`
  background-color: ${props => { throw new Error("STUB"); }};
  flex-grow: 1;
  z-index: 1;
  p {
    margin-bottom: 0;
  }
`;

type StyledMapControlPanelContentProps = {
  isExport?: boolean;
};

const StyledMapControlPanelContent = styled.div.attrs({
  className: 'map-control__panel-content'
})<StyledMapControlPanelContentProps>`
  ${props => { throw new Error("STUB"); }};
  max-height: 500px;
  min-height: 100px;
  min-width: ${props => { throw new Error("STUB"); }}px;
  overflow: ${props => { throw new Error("STUB"); }};
`;

type MapControlPanelHeaderProps = {
  children?: React.ReactNode[];
};

const StyledMapControlPanelHeader = styled.div.attrs({
  className: 'map-control__panel-header'
})<MapControlPanelHeaderProps>`
  display: flex;
  justify-content: space-between;
  background-color: ${props => { throw new Error("STUB"); }};
  height: 32px;
  padding: 6px 12px;
  font-family: ${props => { throw new Error("STUB"); }};
  font-size: 11px;
  color: ${props => { throw new Error("STUB"); }};
  position: relative;
  box-sizing: border-box;
  align-items: center;

  button {
    width: 18px;
    height: 18px;
  }
`;

const StyledMapControlPanelHeaderSplitViewportsTools = styled(StyledMapControlPanelHeader).attrs({
  className: 'map-control__panel-split-viewport-tools'
})`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: self-start;
  height: unset;
`;

const StyledSBCenterFlexbox = styled(CenterFlexbox)`
  width: 100%;
  justify-content: space-between;
  flex-direction: row;
`;

interface StyledDisableableTextProps {
  disabled?: boolean;
}

const StyledDisableableText = styled.span<StyledDisableableTextProps>`
  opacity: ${props => { throw new Error("STUB"); }};
  pointer-events: ${props => { throw new Error("STUB"); }};
`;

const StyledDisableableSwitch = styled(Switch)`
  opacity: ${props => { throw new Error("STUB"); }};
  pointer-events: ${props => { throw new Error("STUB"); }};
`;

const StyledIcon = styled(IconRoundSmall)`
  color: ${props => { throw new Error("STUB"); }};
  background-color: transparent;

  &:hover {
    cursor: pointer;
    background-color: transparent;
    color: ${props => { throw new Error("STUB"); }};
  }
`;

export type MapControlPanelProps = {
  header?: string;
  scale?: number;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  onPinClick?: React.MouseEventHandler<HTMLDivElement>;
  pinnable?: boolean;
  disableClose?: boolean;
  isExport?: boolean;
  logoComponent?: Element;
  mapState?: MapState;
  onToggleSplitMapViewport?: ActionHandler<typeof toggleSplitMapViewport>;
  isViewportUnsyncAllowed?: boolean;
  children?: React.ReactNode;
  className?: string;
};

function MapControlPanelFactory() {
    throw new Error("STUB");
}

export default MapControlPanelFactory;
