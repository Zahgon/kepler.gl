// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useMemo} from 'react';
import {useIntl} from 'react-intl';
import {SidePanelDivider, SidePanelSection} from '../common/styled-components';
import SourceDataCatalogFactory from './common/source-data-catalog';
import FilterPanelFactory from './filter-panel/filter-panel';
import {FILTER_VIEW_TYPES, PANEL_VIEW_TOGGLES} from '@kepler.gl/constants';
import {Filter} from '@kepler.gl/types';
import {Layer} from '@kepler.gl/layers';
import {isSideFilter} from '@kepler.gl/utils';
import {VisStateActions, ActionHandler, UIStateActions, ActionHandlers} from '@kepler.gl/actions';
import {Datasets} from '@kepler.gl/table';

import PanelViewListToggleFactory from './panel-view-list-toggle';
import PanelTitleFactory from './panel-title';
import AddFilterButtonFactory from './filter-panel/add-filter-button';
import DatasetSectionFactory from './layer-panel/dataset-section';
import {PanelMeta} from './common/types';

export type VisStateActionHandlers = ActionHandlers<typeof VisStateActions>;
export type UiStateActionHandlers = ActionHandlers<typeof UIStateActions>;

export type FilterManagerProps = {
  filters: Filter[];
  datasets: Datasets;
  layers: Layer[];
  showDatasetTable: ActionHandler<typeof VisStateActions.showDatasetTable>;
  updateTableColor: ActionHandler<typeof VisStateActions.updateTableColor>;
  removeDataset: ActionHandler<typeof VisStateActions.removeDataset>;
  showAddDataModal: () => void;

  panelMetadata: PanelMeta;
  panelListView: string;
  visStateActions: VisStateActionHandlers;
  uiStateActions: UiStateActionHandlers;
};

type FilterListProps = {
  filters: Filter[];
  datasets: Datasets;
  layers: Layer[];
  filtersByIndex: {
    filter: Filter;
    idx: number;
  }[];
  isAnyFilterAnimating: boolean;
  visStateActions: VisStateActionHandlers;
};

FilterManagerFactory.deps = [
  DatasetSectionFactory,
  FilterPanelFactory,
  PanelTitleFactory,
  AddFilterButtonFactory,
  PanelViewListToggleFactory,
  SourceDataCatalogFactory
];

function FilterManagerFactory(
  DatasetSection: ReturnType<typeof DatasetSectionFactory>,
  FilterPanel: ReturnType<typeof FilterPanelFactory>,
  PanelTitle: ReturnType<typeof PanelTitleFactory>,
  AddFilterButton: ReturnType<typeof AddFilterButtonFactory>,
  PanelViewListToggle: ReturnType<typeof PanelViewListToggleFactory>,
  SourceDataCatalog: ReturnType<typeof SourceDataCatalogFactory>
) {
    throw new Error("STUB");
}

export default FilterManagerFactory;
