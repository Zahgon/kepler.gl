// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import styled, {IStyledComponent} from 'styled-components';
import {BaseComponentProps} from '../types';

export type ToolbarProps = {
  $show?: boolean;
} & BaseComponentProps;

const Toolbar: IStyledComponent<'web', ToolbarProps> = styled.div<ToolbarProps>`
  display: flex;
  flex-direction: row;
  background-color: ${props => { throw new Error("STUB"); }};
  box-shadow: ${props => { throw new Error("STUB"); }};
  font-size: 12px;
  transition: ${props => { throw new Error("STUB"); }};
  margin-top: ${props => { throw new Error("STUB"); }};
  opacity: ${props => { throw new Error("STUB"); }};
  transform: translateX(calc(-50% + 20px));
  pointer-events: ${props => { throw new Error("STUB"); }};
  z-index: 1000;

  .panel-header-dropdown__inner {
    box-shadow: none;
    background-color: transparent;
    display: flex;
  }
`;

Toolbar.displayName = 'Toolbar';

export default Toolbar;
