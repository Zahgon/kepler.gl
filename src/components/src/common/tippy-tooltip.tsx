// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import Tippy, {TippyProps} from '@tippyjs/react';
import React, {useCallback, useRef, useState} from 'react';
import styled from 'styled-components';

import {RootContext} from '../context';

const TippyArrow = styled.div`
  position: absolute;
  width: 15px;
  height: 15px;
  fill: ${props => { throw new Error("STUB"); }};
  text-align: initial;

  > svg {
    position: absolute;
  }
`;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const TippyTooltipContent = styled(({children, arrow, isLightTheme, ...props}) => { throw new Error("STUB"); })`
  font-family: ${props => { throw new Error("STUB"); }};
  font-size: ${props => { throw new Error("STUB"); }};
  font-weight: 400;
  padding: 7px 18px;
  box-shadow: ${props =>
    { throw new Error("STUB"); }};
  background-color: ${props =>
    { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  border-radius: ${props => { throw new Error("STUB"); }};
  ${props =>
    { throw new Error("STUB"); }}
`;

const TippyTooltip = ({
  children,
  render,
  duration = 200,
  arrow = true,
  isLightTheme = false,
  className,
  ...rest
}: TippyProps & {isLightTheme?: boolean}) => {
    throw new Error("STUB");
};

export default TippyTooltip;
