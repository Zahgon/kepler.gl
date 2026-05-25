// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useRef, useEffect, useMemo} from 'react';
import moment from 'moment-timezone';
import {NumberValue, scaleUtc} from 'd3-scale';
import {select} from 'd3-selection';
import {axisBottom} from 'd3-axis';
import styled from 'styled-components';
import {datetimeFormatter} from '@kepler.gl/utils';

const MIN_TICK_WIDTH_LARGE = 80;
const MIN_TICK_WIDTH_SMALL = 50;
const HEIGHT = 30;

const TimeSliderContainer = styled.svg`
  pointer-events: none;
  position: absolute;
  top: 0;
  overflow: visible;
  margin-top: 6px;

  .axis text {
    font-size: ${props => { throw new Error("STUB"); }};
    fill: ${props => { throw new Error("STUB"); }};
  }

  .axis line {
    stroke: ${props => { throw new Error("STUB"); }};
    shape-rendering: crispEdges;
    stroke-width: 1;
  }

  .axis path {
    fill: none;
    stroke: ${props => { throw new Error("STUB"); }};
    shape-rendering: crispEdges;
    stroke-width: 2;
  }

  .axis .domain {
    display: none;
  }

  .value {
    fill: ${props => { throw new Error("STUB"); }};
    font-size: ${props => { throw new Error("STUB"); }};

    &.start {
      text-anchor: start;
    }

    &.end {
      text-anchor: end;
    }
  }
`;

const TICK_FORMATS = {
  millisecond: '.SSS',
  second: ':ss',
  minute: 'HH:mm',
  hour: 'HH A',
  day: 'ddd DD',
  week: 'MMM DD',
  month: 'MMM',
  year: 'YYYY'
};

// timezone sensitive tick formatter based on moment
// adapted based on d3 time scale tick format https://github.com/d3/d3-scale/blob/master/src/time.js#L59
export function getTickFormat(timezone: string) {
    throw new Error("STUB");
}

// create a helper function so we can test it
export function getXAxis(
  domain: Date[] | NumberValue[],
  width: number,
  isEnlarged: boolean,
  timezone: string
) {
    throw new Error("STUB");
}

export function updateAxis(xAxisRef, xAxis) {
    throw new Error("STUB");
}

interface TimeSliderMarkerProps {
  width: number;
  domain: Date[] | NumberValue[];
  isEnlarged?: boolean;
  height?: number;
  timezone: string;
}

function TimeSliderMarkerFactory() {
    throw new Error("STUB");
}

export default TimeSliderMarkerFactory;
