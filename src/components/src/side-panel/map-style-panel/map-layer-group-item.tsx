// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback} from 'react';
import styled from 'styled-components';

import {FormattedMessage} from '@kepler.gl/localization';
import {camelize} from '@kepler.gl/utils';
import {RGBColor} from '@kepler.gl/types';
import {MapConfigChangeUpdaterAction} from '@kepler.gl/actions';
import {MapStyle} from '@kepler.gl/reducers';

import LayerGroupColorPickerFactory from './map-layer-group-color-picker';
import {PanelHeaderActionProps, PanelHeaderActionIcon} from '../panel-header-action';
import {PanelLabelBold, CenterFlexbox, PanelLabelWrapper} from '../../common/styled-components';

const StyledLayerGroupItem = styled.div`
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;

  &:last-child {
    margin-bottom: 0;
  }

  .layer-group__visibility-toggle {
    margin-right: 12px;
  }
`;

const LayerLabel = styled(PanelLabelBold)<{$active: boolean}>`
  color: ${props => { throw new Error("STUB"); }};
`;

export type LayerGroupItemActionIcons = {
  visible: PanelHeaderActionIcon;
  hidden: PanelHeaderActionIcon;
  top: PanelHeaderActionIcon;
};

export type LayerGroupItemProps = {
  PanelHeaderAction: React.FC<PanelHeaderActionProps>;
  onChange: (pd: MapConfigChangeUpdaterAction['payload']) => void;
  slug: string;
  layers: MapStyle['visibleLayerGroups'];
  topLayers: MapStyle['topLayerGroups'];
  actionIcons: LayerGroupItemActionIcons;
  color: RGBColor | null;
  onColorChange: (pd: RGBColor) => void;
  isVisibilityToggleAvailable?: boolean;
  isMoveToTopAvailable?: boolean;
  isColorPickerAvailable?: boolean;
};

LayerGroupItemFactory.deps = [LayerGroupColorPickerFactory];

function LayerGroupItemFactory(LayerGroupColorPicker) {
    throw new Error("STUB");
}

export default LayerGroupItemFactory;
