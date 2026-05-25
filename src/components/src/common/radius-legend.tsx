// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo, FC} from 'react';
import styled from 'styled-components';
import {scaleSqrt} from 'd3-scale';
import {SCALE_TYPES} from '@kepler.gl/constants';
import {formatNumber} from '@kepler.gl/utils';
import {max} from 'd3-array';
import {console as Console} from 'global/window';

const StyledLegend = styled.div<{width: number; height: number}>`
  width: ${props => { throw new Error("STUB"); }}px;
  height: ${props => { throw new Error("STUB"); }}px;
  position: relative;
  svg {
    circle {
      stroke: ${props => { throw new Error("STUB"); }};
      fill: none;
    }
    line {
      stroke: ${props => { throw new Error("STUB"); }};
      stroke-dasharray: 2, 1;
    }
  }
`;

const LabelsOuter = styled.div<{width: number; height: number}>`
  text-align: right;
  position: absolute;
  left: 0;
  top: 0;
  width: ${props => { throw new Error("STUB"); }}px;
  height: ${props => { throw new Error("STUB"); }}px;
`;

const tickHeight = 9;

const ValueLabel = styled.div`
  position: absolute;
  font-size: ${tickHeight}px;
  height: ${tickHeight}px;
  line-height: ${tickHeight}px;
  margin-top: -${tickHeight / 2}px;
  color: ${props => { throw new Error("STUB"); }};
  background-color: ${props => { throw new Error("STUB"); }};
  padding: 0 2px;
  border-radius: 2px;
`;

const margin = {left: 1, top: 5, right: 2, bottom: 5};

type Props = {
  width: number;
  scaleType: string;
  domain: [number, number];
  fieldType: string;
  range: [number, number];
};

const RadiusLegend: FC<Props> = ({scaleType, width, domain, range, fieldType}) => {
    throw new Error("STUB");
};

export default RadiusLegend;
