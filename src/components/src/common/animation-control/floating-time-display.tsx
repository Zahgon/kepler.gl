// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import styled from 'styled-components';
import classnames from 'classnames';
import {Minus} from '../icons';
import {DEFAULT_TIME_FORMAT} from '@kepler.gl/constants';
import {CenterFlexbox} from '../../common/styled-components';
import {datetimeFormatter} from '@kepler.gl/utils';

const StyledTimeDisplayWrapper = styled.div.attrs({
  className: 'floating-time-display'
})`
  bottom: ${props => { throw new Error("STUB"); }};
  display: flex;
  position: absolute;
  width: 100%;
  margin-left: -${props => { throw new Error("STUB"); }}px;
  justify-content: center;
  pointer-events: none; /* prevent padding from blocking input */
  & > * {
    /* all children should allow input */
    pointer-events: all;
  }
`;

const StyledTimeDisplay = styled.div.attrs(props => { throw new Error("STUB"); })`
  background-color: ${props => { throw new Error("STUB"); }};
  border-radius: ${props => { throw new Error("STUB"); }}px;
  color: ${props => { throw new Error("STUB"); }};
  display: flex;
  height: ${props => { throw new Error("STUB"); }}px;
  justify-content: center;
  min-width: ${props => { throw new Error("STUB"); }}px;
  opacity: ${props => { throw new Error("STUB"); }};
  padding: ${props => { throw new Error("STUB"); }};
`;

const StyledTimeDisplayGroups = styled.div`
  align-items: center;
  display: flex;
  flex-direction: row;
`;

const StyledTimeDisplayRows = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const StyledTimeDisplayTop = styled.div.attrs({
  className: 'animation-control__time-display__top'
})`
  color: ${props => { throw new Error("STUB"); }};
  display: flex;
  font-size: 12px;
  font-weight: 500;
  justify-content: center;
`;

const StyledTimeDisplayBottom = styled.div.attrs({
  className: 'animation-control__time-display__bottom'
})`
  color: ${props => { throw new Error("STUB"); }};
  display: flex;
  font-size: 14px;
  font-weight: 500;
  justify-content: center;
`;

const StyledTimeValueGroup = styled.div.attrs({
  className: 'animation-control__time-value-group'
})`
  display: flex;
  flex-direction: column;
`;

const StyledHorizontalBar = styled.div.attrs({
  className: 'animation-control__horizontal-bar'
})`
  margin: 0 12px;
`;

const TimeDivider = () => { throw new Error("STUB"); };

interface TimeDisplayRowProps {
  timeValues?: string[];
}

const TimeDisplayRow = ({timeValues = []}: TimeDisplayRowProps) => { throw new Error("STUB"); };

interface FloatingTimeDisplayProps {
  currentTime: number | number[];
  defaultTimeFormat?: string | null;
  timeFormat?: string | null;
  timezone?: string | null;
}

export default function FloatingTimeDisplayFactory() {
    throw new Error("STUB");
}
