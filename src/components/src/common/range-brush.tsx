// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {Component, createRef} from 'react';
import styled, {withTheme} from 'styled-components';
import {select, Selection} from 'd3-selection';
import {BrushBehavior, brushX} from 'd3-brush';
import {normalizeSliderValue} from '@kepler.gl/utils';

interface StyledGProps {
  $isRanged?: boolean;
}

const StyledG = styled.g<StyledGProps>`
  .selection {
    stroke: none;
    fill: ${props => { throw new Error("STUB"); }};
    fill-opacity: ${props => { throw new Error("STUB"); }};
  }
  .handle {
    fill: ${props => { throw new Error("STUB"); }};
    fill-opacity: 0.3;
  }
`;

function moveRight(startSel, selection) {
    throw new Error("STUB");
}
// style brush resize handle
// https://github.com/crossfilter/crossfilter/blob/gh-pages/index.html#L466
const getHandlePath = (props: RangeBrushProps) => {
    throw new Error("STUB");
};

export type OnBrush = (val0: number, val1: number) => void;

export interface RangeBrushProps {
  isRanged?: boolean;
  theme?: any;
  range: number[];
  value: number[];
  onBrushStart: () => void;
  onBrushEnd: () => void;
  width: number;
  height: number;
  onBrush: OnBrush;
  step?: number;
  marks?: number[];
  onMouseoverHandle: () => void;
  onMouseoutHandle: () => void;
}

function RangeBrushFactory(): React.ComponentType<RangeBrushProps> {
    throw new Error("STUB");
}

export default RangeBrushFactory;
