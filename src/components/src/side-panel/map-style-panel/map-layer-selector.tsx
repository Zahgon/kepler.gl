// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled from 'styled-components';
import PanelHeaderActionFactory from '../panel-header-action';
import LayerGroupItemFactory, {LayerGroupItemActionIcons} from './map-layer-group-item';
import {EyeSeen, EyeUnseen} from '../../common/icons';

import {PanelLabel, PanelContent} from '../../common/styled-components';
import {FormattedMessage} from '@kepler.gl/localization';
import {VisibleLayerGroups} from '@kepler.gl/types';
import {Upload} from '@kepler.gl/cloud-providers';
import {
  THREE_D_BUILDING_LAYER_GROUP_SLUG,
  BACKGROUND_LAYER_GROUP_SLUG,
  DEFAULT_LAYER_GROUP
} from '@kepler.gl/constants';
import {
  MapConfigChangeUpdaterAction,
  Set3dBuildingColorUpdaterAction,
  SetBackgroundColorUpdaterAction
} from '@kepler.gl/actions';
import {MapStyle} from '@kepler.gl/reducers';

function noop() {
    throw new Error("STUB");
}

const StyledInteractionPanel = styled.div`
  padding-bottom: 12px;
`;

export type LayerGroupSelectorProps = {
  layers: VisibleLayerGroups;
  editableLayers: DEFAULT_LAYER_GROUP[];
  onChange: (payload: MapConfigChangeUpdaterAction['payload']) => void;
  topLayers: MapStyle['topLayerGroups'];
  threeDBuildingColor: MapStyle['threeDBuildingColor'];
  on3dBuildingColorChange: (pd: Set3dBuildingColorUpdaterAction['payload']) => void;
  backgroundColor: MapStyle['backgroundColor'];
  onBackgroundColorChange: (pd: SetBackgroundColorUpdaterAction['payload']) => void;
  actionIcons?: LayerGroupItemActionIcons;
};

LayerGroupSelectorFactory.deps = [PanelHeaderActionFactory, LayerGroupItemFactory];

function LayerGroupSelectorFactory(
  PanelHeaderAction: ReturnType<typeof PanelHeaderActionFactory>,
  LayerGroupItem: ReturnType<typeof LayerGroupItemFactory>
) {
    throw new Error("STUB");
}

export default LayerGroupSelectorFactory;
