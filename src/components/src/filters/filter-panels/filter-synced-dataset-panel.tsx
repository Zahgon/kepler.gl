// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useMemo} from 'react';
import styled, {withTheme} from 'styled-components';

import {FormattedMessage} from '@kepler.gl/localization';
import {ALL_FIELD_TYPES} from '@kepler.gl/constants';
import {getAnimatableVisibleLayers} from '@kepler.gl/utils';

import {Button} from '../../common/styled-components';
import {Add, Trash} from '../../common/icons';
import TippyTooltip from '../../common/tippy-tooltip';
import FilterPanelHeaderFactory from '../../side-panel/filter-panel/filter-panel-header';
import SourceSelectorFactory from '../../side-panel/common/source-selector';
import SourceDataSelectorFactory from '../../side-panel/common/source-data-selector';
import LayerTypeListItemFactory from '../../side-panel/layer-panel/layer-type-list-item';

const TrashIcon = styled(Trash)`
  cursor: pointer;
  color: ${props => { throw new Error("STUB"); }};
  margin-left: 8px;
`;

const SyncedDatasetsArea = styled.div`
  .side-panel-section {
    margin-bottom: 0;
  }
`;

const StyledContentTitle = styled.div`
  color: ${props => { throw new Error("STUB"); }};
  margin-bottom: 8px;
`;

const StyledSeparator = styled.div`
  border-left: 1px dashed ${props => { throw new Error("STUB"); }};
  height: 16px;
  margin: 4px 0 4px 8px;
`;

const StyledButton = styled(Button)`
  margin-top: 2px;
  padding: 2px;
`;

function getDatasetsWithTimeField(datasets) {
    throw new Error("STUB");
}

function getTimeFields(dataset) {
    throw new Error("STUB");
}

function DatasetItemFactory(SourceSelector, FilterPanelHeader) {
    throw new Error("STUB");
}

DatasetItemFactory.deps = [SourceSelectorFactory, FilterPanelHeaderFactory];

const StyledLayerTimeline = styled.div`
  display: flex;
  align-items: center;
`;

const StyledLayerList = styled.div`
  flex: 1;
`;

function LayerTimelineFactory(LayerTypeListItem) {
    throw new Error("STUB");
}

LayerTimelineFactory.deps = [LayerTypeListItemFactory];

function SyncedDatasetButtonFactory() {
    throw new Error("STUB");
}

function SyncLayerTimelineButtonFactory() {
    throw new Error("STUB");
}

function FilterSyncedDatasetPanelFactory(
  DatasetItem,
  LayerTimeline,
  SourceDataSelector,
  SyncedDatasetButton,
  SyncLayerTimelineButton
) {
    throw new Error("STUB");
}

FilterSyncedDatasetPanelFactory.deps = [
  DatasetItemFactory,
  LayerTimelineFactory,
  SourceDataSelectorFactory,
  SyncedDatasetButtonFactory,
  SyncLayerTimelineButtonFactory
];

export default FilterSyncedDatasetPanelFactory;
