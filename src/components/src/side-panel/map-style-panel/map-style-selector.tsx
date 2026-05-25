// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {ComponentType} from 'react';
import styled from 'styled-components';
import classnames from 'classnames';

import {FormattedMessage} from '@kepler.gl/localization';
import {MapStyle} from '@kepler.gl/reducers';
import {NO_BASEMAP_ICON} from '@kepler.gl/constants';
import {MapStyles} from '@kepler.gl/types';
import {getApplicationConfig} from '@kepler.gl/utils';

import {ArrowDown} from '../../common/icons';
import PanelHeaderActionFactory from '../panel-header-action';
import {
  PanelHeaderContent,
  PanelHeaderTitle,
  PanelLabel,
  StyledPanelHeader,
  StyledPanelHeaderProps
} from '../../common/styled-components';
import {BaseProps} from '../../common/icons';
import {PanelHeaderActionIcon} from '../panel-header-action';

type StyledMapDropdownProps = StyledPanelHeaderProps & {hasCallout: boolean};

const StyledMapDropdown = styled(StyledPanelHeader)<StyledMapDropdownProps>`
  height: 48px;
  margin-bottom: 5px;
  opacity: 1;
  position: relative;
  transition: opacity 0.05s ease-in, height 0.25s ease-out;

  &.collapsed {
    height: 0;
    margin-bottom: 0;
    opacity: 0;
  }

  &:hover {
    cursor: pointer;
    background-color: ${props => { throw new Error("STUB"); }};
  }

  .map-title-block img {
    margin-right: 12px;
  }

  .map-preview {
    border-radius: 3px;
    height: 30px;
    width: 40px;
  }

  &.selected {
    outline: 1px solid #caf2f4;
  }

  /* show callout dot if props.hasCallout and theme provides calloutDot base styles */
  &:after {
    ${({theme}) => { throw new Error("STUB"); }}
    background-color: #00ACF5;
    top: 12px;
    left: 15px;
    display: ${({theme, hasCallout}) => { throw new Error("STUB"); }};
  }

  .custom-style-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
`;

export type MapStyleSelectorProps = {
  mapStyle: MapStyle;
  onChange: (payload: string) => void;
  toggleActive: () => void;
  isSelecting: boolean;
  customMapStylesActions?: Record<
    string,
    {
      id: string;
      IconComponent: PanelHeaderActionIcon;
      tooltip: string;
      onClick: () => void;
    }[]
  >;
  actionIcons?: Record<string, ComponentType<Partial<BaseProps>>>;
};

MapStyleSelectorFactory.deps = [PanelHeaderActionFactory];

function MapStyleSelectorFactory(PanelHeaderAction: ReturnType<typeof PanelHeaderActionFactory>) {
    throw new Error("STUB");
}

export default MapStyleSelectorFactory;
