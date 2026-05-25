// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled from 'styled-components';
import {Tooltip} from '../common/styled-components';
import {FormattedMessage} from '@kepler.gl/localization';
import {BaseProps} from '../common/icons';

type StyledPanelTabProps = {
  $active?: boolean;
};

export type PanelItem = {
  id: string;
  label: string;
  iconComponent: React.ComponentType<Partial<BaseProps>>;
};

export type PanelTabProps = {
  isActive: boolean;
  panel: PanelItem;
  onClick: (e: React.MouseEvent<HTMLDivElement>) => void;
};

export const StyledPanelTab = styled.div.attrs({
  className: 'side-panel__tab'
})<StyledPanelTabProps>`
  align-items: flex-end;
  border-bottom-style: solid;
  border-bottom-width: 2px;
  border-bottom-color: ${props =>
    { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  display: flex;
  justify-content: center;
  margin-right: ${props => { throw new Error("STUB"); }}px;
  padding-bottom: ${props => { throw new Error("STUB"); }}px;
  width: ${props => { throw new Error("STUB"); }};

  &:hover {
    cursor: pointer;
    color: ${props => { throw new Error("STUB"); }};
  }
`;

export function PanelTabFactory() {
    throw new Error("STUB");
}

export default PanelTabFactory;
