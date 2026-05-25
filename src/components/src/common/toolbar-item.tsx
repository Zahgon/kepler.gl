// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled from 'styled-components';
import classnames from 'classnames';
import {FormattedMessage} from '@kepler.gl/localization';
import {ComponentType, MouseEvent} from 'react';

interface StyledDivProps {
  $active?: boolean;
}

const StyledDiv = styled.div.attrs(props => { throw new Error("STUB"); })<StyledDivProps>`
  color: ${props =>
    { throw new Error("STUB"); }};
  padding: 12px 20px;
  align-items: center;
  display: flex;
  flex-direction: column;
  width: 110px;
  justify-content: space-between;
  border: 1px solid ${props => { throw new Error("STUB"); }};
  border-radius: ${props => { throw new Error("STUB"); }};
  background-color: ${props =>
    { throw new Error("STUB"); }};

  .toolbar-item__svg-container {
    margin-bottom: 4px;
  }
  .toolbar-item__title {
    white-space: nowrap;
    color: ${props => { throw new Error("STUB"); }};
  }

  &:hover {
    background-color: ${props => { throw new Error("STUB"); }};
    border-color: ${props => { throw new Error("STUB"); }};
    svg {
      color: ${props => { throw new Error("STUB"); }};
    }
    cursor: pointer;
  }
`;

export type ToolbarItemProps = {
  id?: string;
  key?: string;
  label: string;
  className?: string;
  active?: boolean;
  onClose?: () => void;
  onClick: ((event: MouseEvent<HTMLDivElement>) => void) | null;
  icon?: ComponentType<any>;
};

const ToolbarItem = React.memo((props: ToolbarItemProps) => { throw new Error("STUB"); });

ToolbarItem.displayName = 'ToolbarItem';

export default ToolbarItem;
