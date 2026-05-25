// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useState, ComponentType, ReactElement, useCallback} from 'react';
import styled from 'styled-components';
import Switch from '../../common/switch';
import BrushConfigFactory from './brush-config';
import TooltipConfigFactory from './tooltip-config';
import GeocoderConfigFactory from './geocoder-config';
import {Datasets} from '@kepler.gl/table';
import {InteractionConfig, ValueOf} from '@kepler.gl/types';
import {
  setColumnDisplayFormat as setColumnDisplayFormatAction,
  ActionHandler
} from '@kepler.gl/actions';

import {
  StyledPanelHeader,
  PanelHeaderTitle,
  PanelHeaderContent,
  PanelContent
} from '../../common/styled-components';
import {Messages, Crosshairs, CursorClick, Pin} from '../../common/icons';

import {FormattedMessage} from '@kepler.gl/localization';

interface InteractionPanelProps {
  datasets: Datasets;
  config: ValueOf<InteractionConfig>;
  onConfigChange: any;
  interactionConfigIcons?: {
    [key: string]: React.ElementType;
  };
  setColumnDisplayFormat: ActionHandler<typeof setColumnDisplayFormatAction>;
}

const StyledInteractionPanel = styled.div`
  padding-bottom: 6px;
  contain: layout paint;
`;

InteractionPanelFactory.deps = [TooltipConfigFactory, BrushConfigFactory, GeocoderConfigFactory];

const INTERACTION_CONFIG_ICONS: {[key: string]: React.ElementType} = {
  tooltip: Messages,
  geocoder: Pin,
  brush: Crosshairs,
  coordinate: CursorClick
};

function InteractionPanelFactory(
  TooltipConfig: ReturnType<typeof TooltipConfigFactory>,
  BrushConfig: ReturnType<typeof BrushConfigFactory>,
  GeocoderConfig: ReturnType<typeof GeocoderConfigFactory>
): ComponentType<InteractionPanelProps> {
    throw new Error("STUB");
}

export default InteractionPanelFactory;
