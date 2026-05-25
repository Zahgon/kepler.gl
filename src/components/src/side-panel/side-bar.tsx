// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {Component} from 'react';
import styled from 'styled-components';
import {ArrowRight} from '../common/icons';

export type CollapseButtonProps = {
  isOpen: boolean;
  onClick: (e: React.MouseEvent<HTMLDivElement>) => void;
};

export type SideBarProps = {
  width: number;
  isOpen: boolean;
  minifiedWidth: number;
  onOpenOrClose: (arg: {isOpen: boolean}) => void;
  shouldShowCollapseButton?: boolean | null;
  children?: React.ReactNode;
};

const StyledSidePanelContainer = styled.div<{width: number}>`
  z-index: 99;
  height: 100%;
  width: ${props => { throw new Error("STUB"); }}px;
  display: flex;
  transition: width 250ms;
  position: absolute;
  padding-top: ${props => { throw new Error("STUB"); }}px;
  padding-right: ${props => { throw new Error("STUB"); }}px;
  padding-bottom: ${props => { throw new Error("STUB"); }}px;
  padding-left: ${props => { throw new Error("STUB"); }}px;
  pointer-events: none; /* prevent padding from blocking input */
  & > * {
    /* all children should allow input */
    pointer-events: all;
  }
`;

const SideBarContainer = styled.div<{left: number}>`
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  transition: left 250ms, right 250ms;
  left: ${props => { throw new Error("STUB"); }}px;
  align-items: stretch;
  flex-grow: 1;
`;

const SideBarInner = styled.div`
  background-color: ${props => { throw new Error("STUB"); }};
  border-radius: 1px;
  display: flex;
  flex-direction: column;
  height: 100%;
  border-left: ${props => { throw new Error("STUB"); }}px solid
    ${props => { throw new Error("STUB"); }};
`;

const StyledCollapseButton = styled.div`
  align-items: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  justify-content: center;
  background-color: ${props => { throw new Error("STUB"); }};
  border-radius: 1px;
  color: ${props => { throw new Error("STUB"); }};
  display: flex;
  height: 20px;
  position: absolute;
  right: -8px;
  top: ${props => { throw new Error("STUB"); }}px;
  width: 20px;

  &:hover {
    cursor: pointer;
    box-shadow: none;
    background-color: ${props => { throw new Error("STUB"); }};
  }
`;

export const CollapseButtonFactory = () => {
    throw new Error("STUB");
};

SidebarFactory.deps = [CollapseButtonFactory];

function SidebarFactory(CollapseButton: ReturnType<typeof CollapseButtonFactory>) {
    throw new Error("STUB");
}

export default SidebarFactory;
