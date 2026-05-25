// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useMemo} from 'react';
import TimeRangeFilterFactory from '../time-range-filter';
import {Clock} from '../../common/icons';
import {TimeRangeFilterPanelComponent} from './types';
import {isSideFilter, getTimelineFromFilter} from '@kepler.gl/utils';
import FilterPanelHeaderFactory from '../../side-panel/filter-panel/filter-panel-header';
import PanelHeaderActionFactory from '../../side-panel/panel-header-action';
import FieldSelectorFactory from '../../common/field-selector';
import {StyledFilterContent} from '../../common/styled-components';
import {getSupportedFilterFields} from './new-filter-panel';
import {FILTER_TYPES} from '@kepler.gl/constants';
import TimeSyncedFieldSelectorFactory from './time-synced-field-selector';
import FilterSyncedDatasetPanelFactory from './filter-synced-dataset-panel';

const SYNC_FILTER_ID_LENGTH = 2;

TimeRangeFilterPanelFactory.deps = [
  TimeRangeFilterFactory,
  FilterPanelHeaderFactory,
  FieldSelectorFactory,
  PanelHeaderActionFactory,
  TimeSyncedFieldSelectorFactory,
  FilterSyncedDatasetPanelFactory
];

function TimeRangeFilterPanelFactory(
  TimeRangeFilter: ReturnType<typeof TimeRangeFilterFactory>,
  FilterPanelHeader: ReturnType<typeof FilterPanelHeaderFactory>,
  FieldSelector: ReturnType<typeof FieldSelectorFactory>,
  PanelHeaderAction: ReturnType<typeof PanelHeaderActionFactory>,
  TimeSyncedFieldSelector: ReturnType<typeof TimeSyncedFieldSelectorFactory>,
  FilterSyncedDatasetPanel: ReturnType<typeof FilterSyncedDatasetPanelFactory>
) {
    throw new Error("STUB");
}

export default TimeRangeFilterPanelFactory;
