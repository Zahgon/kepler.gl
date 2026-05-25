// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import classnames from 'classnames';
import React, {useCallback, PropsWithChildren, ElementType, CSSProperties, ReactNode} from 'react';
import styled, {IStyledComponent} from 'styled-components';
import {ArrowRight} from './icons';
import Checkbox from './switch';
import {BaseComponentProps} from '../types';
import TippyTooltip from './tippy-tooltip';

export type ActionPanelProps = PropsWithChildren<{
  color?: string;
  className?: string;
  direction?: CSSProperties['direction'];
}>;

export type ActionPanelItemProps = PropsWithChildren<{
  color?: string;
  className?: string;
  Icon?: ElementType;
  label: string;
  onClick?: () => void;
  isSelection?: boolean;
  isActive?: boolean;
  isDisabled?: boolean;
  tooltipText?: string | null;
  style?: CSSProperties;
}>;

const StyledItem = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  font-size: 12px;
  line-height: 14px;
  padding: 8px 16px 8px 8px;
  min-height: ${props => { throw new Error("STUB"); }}px;
  text-transform: capitalize;
  background-color: ${props => { throw new Error("STUB"); }};
  max-width: 200px;
  position: relative;

  ${props => { throw new Error("STUB"); }} &:hover {
    color: ${props => { throw new Error("STUB"); }};
    .nested-group {
      display: block;
    }
  }

  .label {
    margin-left: 8px;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .label-icon {
    margin-left: 4px;
    margin-bottom: -2px;
  }
  .icon {
    width: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .nested-group {
    max-width: 200px;
    overflow: hidden;
    display: none;
    color: ${props => { throw new Error("STUB"); }};
    position: absolute;
    left: 100%;
    top: 0px;
    padding-left: 4px;

    label {
      white-space: nowrap;
      text-overflow: ellipsis;
    }
  }
`;

const StyledCheckedbox = styled(Checkbox)`
  label {
    margin-bottom: 0;
    color: ${props => { throw new Error("STUB"); }};
    padding-left: 20px;
    line-height: 12px;

    &:before {
      width: 12px;
      height: 12px;
      background-color: ${props => { throw new Error("STUB"); }};
    }
    &:hover {
      color: ${props => { throw new Error("STUB"); }};
    }
  }
`;

const renderChildren = (child: ReactNode, index: number) =>
  { throw new Error("STUB"); };

export const ActionPanelItem = React.memo(
  ({
    children,
    color,
    className,
    Icon,
    label,
    onClick,
    isSelection,
    isActive,
    isDisabled,
    tooltipText,
    style
  }: ActionPanelItemProps) => {
        throw new Error("STUB");
    }
);

ActionPanelItem.displayName = 'ActionPanelItem';

export type StyledActionPanelProps = BaseComponentProps & {
  direction?: string;
};

const StyledActionPanel: IStyledComponent<
  'web',
  StyledActionPanelProps
> = styled.div<StyledActionPanelProps>`
  display: flex;
  flex-direction: ${props => { throw new Error("STUB"); }};
  box-shadow: ${props => { throw new Error("STUB"); }};
  transition: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};

  .action-panel-item {
    ${props =>
      { throw new Error("STUB"); }} &:last-of-type {
      border-bottom: 0;
    }
  }
`;

// React compound element https://medium.com/@Dane_s/react-js-compound-components-a6e54b5c9992
// @ts-expect-error looks like not valid default value for direction prop
const ActionPanel = ({children, className, direction = 'column'}: ActionPanelProps) => { throw new Error("STUB"); };

ActionPanel.displayName = 'ActionPanel';

export default ActionPanel;
