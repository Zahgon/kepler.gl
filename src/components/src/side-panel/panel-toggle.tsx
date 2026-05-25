// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback} from 'react';
import styled from 'styled-components';
import PanelTabFactory, {PanelItem} from './panel-tab';
import {toggleSidePanel, ActionHandler} from '@kepler.gl/actions';

type PanelToggleProps = {
  panels: PanelItem[];
  activePanel: string | null;
  togglePanel: ActionHandler<typeof toggleSidePanel>;
};

const PanelHeaderBottom = styled.div.attrs({
  className: 'side-side-panel__header__bottom'
})`
  background-color: ${props => { throw new Error("STUB"); }};
  border-bottom: 1px solid ${props => { throw new Error("STUB"); }};
  padding: 0 16px;
  display: flex;
  min-height: 30px;
`;

PanelToggleFactory.deps = [PanelTabFactory];

function PanelToggleFactory(PanelTab: ReturnType<typeof PanelTabFactory>) {
    throw new Error("STUB");
}

export default PanelToggleFactory;
