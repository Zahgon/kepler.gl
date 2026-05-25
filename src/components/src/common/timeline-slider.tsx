// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import styled, {IStyledComponent} from 'styled-components';
import throttle from 'lodash/throttle';
import classnames from 'classnames';
import {clamp, datetimeFormatter} from '@kepler.gl/utils';
import {media} from '@kepler.gl/styles';
import {DEFAULT_TIME_FORMAT, ANIMATION_WINDOW} from '@kepler.gl/constants';
import {Timeline} from '@kepler.gl/types';
import Slider from './slider/slider';
import {BaseComponentProps} from '../types';

function noop() {
    throw new Error("STUB");
}

const SLIDER_MARGIN_PALM = 6;

export type AnimationControlSliderProps = BaseComponentProps;

const AnimationControlSlider: IStyledComponent<'web', AnimationControlSliderProps> = styled.div`
  display: flex;
  align-items: center;
`;

const SliderWrapper = styled.div`
  display: flex;
  position: relative;
  flex-grow: 1;
  margin: 0 4px;
  padding: 0 6px;

  ${media.palm`
    margin: 0 ${SLIDER_MARGIN_PALM}px;
  `}
`;

const StyledSlider = styled(Slider)`
  .kg-range-slider__bar {
    // change colors
  }
`;

const StyledDomain = styled.div.attrs(props => { throw new Error("STUB"); })`
  color: ${props => { throw new Error("STUB"); }};
  font-weight: 400;
  font-size: 10px;
  flex-shrink: 0;
  white-space: nowrap;
`;

const PROGRESS_BAR_HEIGHT = 8;

interface TimelineSliderProps {
  timeline: Timeline;
  setTimelineValue: (value: [number] | [number, number]) => void;
  enableBarDrag?: boolean;
  showDomainTimes?: boolean;
  height?: number;
  className?: string | null;
  style?: object;
}

function TimelineSliderFactory() {
    throw new Error("STUB");
}

export default TimelineSliderFactory;
