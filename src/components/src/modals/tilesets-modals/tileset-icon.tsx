// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled from 'styled-components';

const TileIconContainer = styled.div`
  display: flex;
  flex-direction: column;
  text-align: center;
  cursor: pointer;
`;

type TileIconProps = {
  selected?: boolean;
};

const TileIcon = styled.div<TileIconProps>`
  background-color: ${props => { throw new Error("STUB"); }};
  color: ${props =>
    { throw new Error("STUB"); }};
  opacity: ${props => { throw new Error("STUB"); }};
`;

const TileLabel = styled.div<TileIconProps>`
  font-weight: ${props => { throw new Error("STUB"); }};
`;

type TilesetIconProps = {
  Icon: React.ReactNode;
  name: string;
  onClick: () => void;
  selected?: boolean;
};

const TilesetIcon: React.FC<TilesetIconProps> = ({Icon, name, onClick, selected = false}) => { throw new Error("STUB"); };

export default TilesetIcon;
