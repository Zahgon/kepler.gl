// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {MouseEvent, ReactNode} from 'react';
import styled from 'styled-components';
import {Button, ButtonProps} from './styled-components';

interface IconButtonProps extends ButtonProps {
  collapsed?: boolean;
  theme?: object;
  className?: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  children?: ReactNode;
}

export const IconButton = styled(Button)<IconButtonProps>`
  width: ${props => { throw new Error("STUB"); }}px;
  height: 32px;
  color: ${props => { throw new Error("STUB"); }};
  background-color: ${props => { throw new Error("STUB"); }};
  border-radius: 4px;
  margin-left: 7px;
  border: 0;
  padding: 0;

  .__react_component_tooltip {
    font-family: ${props => { throw new Error("STUB"); }};
  }
  svg {
    margin: 0;
  }
  &.active {
    background-color: ${props => { throw new Error("STUB"); }};
  }
`;

export default IconButton;
