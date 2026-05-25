// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled, {IStyledComponent} from 'styled-components';
import {Minus} from './icons';
import {datetimeFormatter} from '@kepler.gl/utils';
import {BaseComponentProps} from '../types';

export type TimeValueWrapperProps = BaseComponentProps & {
  $isEnlarged?: boolean;
};

const TimeValueWrapper: IStyledComponent<
  'web',
  TimeValueWrapperProps
> = styled.div<TimeValueWrapperProps>`
  display: flex;
  align-items: center;
  font-size: ${props => { throw new Error("STUB"); }};
  justify-content: ${props => { throw new Error("STUB"); }};

  .horizontal-bar {
    padding: 0 12px;
    color: ${props => { throw new Error("STUB"); }};
  }

  .time-value {
    display: flex;
    flex-direction: ${props => { throw new Error("STUB"); }};
    align-items: flex-start;
    max-width: ${props => { throw new Error("STUB"); }};
    span {
      color: ${props => { throw new Error("STUB"); }};
    }
  }

  .time-value:last-child {
    align-items: flex-end;
    text-align: right;
  }
`;

const TimeValue = ({value}) => { throw new Error("STUB"); };

interface TimeTitleProps {
  value: number[];
  isEnlarged?: boolean;
  timezone?: string | null;
  timeFormat: string;
}

function TimeRangeSliderTimeTitleFactory() {
    throw new Error("STUB");
}

export default TimeRangeSliderTimeTitleFactory;
