// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled from 'styled-components';
import {FormattedMessage} from '@kepler.gl/localization';
import {Add} from '../../common/icons';
import {Button} from '../../common/styled-components';

import SourceDataCatalogFactory from '../common/source-data-catalog';
import {UIStateActions, VisStateActions, ActionHandler} from '@kepler.gl/actions';
import {Datasets} from '@kepler.gl/table';

type AddDataButtonProps = {
  onClick: () => void;
  isInactive: boolean;
};

type DatasetSectionProps = {
  datasets: Datasets;
  showDatasetList?: boolean;
  showDeleteDataset?: boolean;
  showDatasetTable: ActionHandler<typeof VisStateActions.showDatasetTable>;
  updateTableColor: ActionHandler<typeof VisStateActions.updateTableColor>;
  removeDataset: ActionHandler<typeof UIStateActions.openDeleteModal>;
  showAddDataModal: () => void;
};

const StyledDatasetTitle = styled.div<{$showDatasetList?: boolean}>`
  line-height: ${props => { throw new Error("STUB"); }};
  font-weight: 400;
  letter-spacing: 1.25px;
  color: ${props => { throw new Error("STUB"); }};
  font-size: 11px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${props => { throw new Error("STUB"); }};
`;

const StyledDatasetSection = styled.div`
  border-bottom: 1px solid ${props => { throw new Error("STUB"); }};
`;

export function AddDataButtonFactory() {
    throw new Error("STUB");
}

DatasetSectionFactory.deps = [SourceDataCatalogFactory, AddDataButtonFactory];

function DatasetSectionFactory(
  SourceDataCatalog: ReturnType<typeof SourceDataCatalogFactory>,
  AddDataButton: ReturnType<typeof AddDataButtonFactory>
) {
    throw new Error("STUB");
}

export default DatasetSectionFactory;
