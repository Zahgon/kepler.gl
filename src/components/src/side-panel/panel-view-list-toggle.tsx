// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import styled from 'styled-components';
import OrderByList from '../common/icons/order-by-list';
import OrderByDataset from '../common/icons/order-by-dataset';
import {Tooltip} from '../common/styled-components';
import {FormattedMessage} from '@kepler.gl/localization';
import {PanelListView} from '@kepler.gl/types';
import {PANEL_VIEW_TOGGLES} from '@kepler.gl/constants';

type ToggleOptionProps = {
  isActive: boolean;
  onClick: () => void;
  option: (typeof TOGGLE_OPTIONS)[0];
};

type PanelViewListToggleProps = {
  mode: PanelListView;
  togglePanelListView: (view: string) => void;
};

const PanelViewListToggleContainer = styled.div.attrs({
  className: 'panel-view-list-toggle'
})``;

const PanelViewListToggleWrapper = styled.div.attrs({
  className: 'panel-view-list-toggle-inner'
})`
  display: flex;
  justify-content: flex-end;
  align-content: center;
  gap: 10px;
`;

export const StyledToggleOption = styled.div.attrs({
  className: 'layer-panel-toggle-option'
})<{$active: boolean}>`
  color: ${props => { throw new Error("STUB"); }};
  &:hover {
    cursor: pointer;
    color: ${props => { throw new Error("STUB"); }};
  }
`;

function ToggleOptionFactory() {
    throw new Error("STUB");
}

const TOGGLE_OPTIONS = [
  {
    id: PANEL_VIEW_TOGGLES.list,
    iconComponent: OrderByList,
    label: 'sidebar.panelViewToggle.list'
  },
  {
    id: PANEL_VIEW_TOGGLES.byDataset,
    iconComponent: OrderByDataset,
    label: 'sidebar.panelViewToggle.byDataset'
  }
];

PanelViewListToggleFactory.deps = [ToggleOptionFactory];

function PanelViewListToggleFactory(ToggleOption: ReturnType<typeof ToggleOptionFactory>) {
    throw new Error("STUB");
}

export default PanelViewListToggleFactory;
