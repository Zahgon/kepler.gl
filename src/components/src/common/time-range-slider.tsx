// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import throttle from 'lodash/throttle';
import styled, {IStyledComponent} from 'styled-components';

import RangeSliderFactory from './range-slider';
import TimeSliderMarkerFactory from './time-slider-marker';
import PlaybackControlsFactory from './animation-control/playback-controls';
import TimeRangeSliderTimeTitleFactory from './time-range-slider-time-title';
import {LineChart, Timeline, AnimationConfig, TimeBins} from '@kepler.gl/types';
import {ActionHandler, setFilterPlot} from '@kepler.gl/actions';
import AnimationControlFactory from './animation-control/animation-control';
import {BaseComponentProps} from '../types';

const animationControlWidth = 176;
const animationControlExportWidth = 19;

type TimeRangeSliderProps = {
  domain?: [number, number];
  value: [number, number];
  isEnlarged?: boolean;
  isMinified?: boolean;
  hideTimeTitle?: boolean;
  isAnimating: boolean;
  timeFormat: string;
  timezone?: string | null;
  timeBins?: TimeBins;
  plotType?: {
    [key: string]: any;
  };
  lineChart?: LineChart;
  step: number;
  isAnimatable?: boolean;
  speed: number;
  animationWindow: string;
  resetAnimation?: () => void;
  toggleAnimation: () => void;
  exportAnimation?: () => void;
  updateAnimationSpeed?: (val: number) => void;
  setFilterAnimationWindow?: (id: string) => void;
  setFilterPlot?: ActionHandler<typeof setFilterPlot>;
  onChange: (v: number[]) => void;
  timeline: Timeline;
  invertTrendColor?: boolean;
  animationConfig?: AnimationConfig;
};

export type StyledSliderContainerProps = BaseComponentProps & {
  $isEnlarged?: boolean;
};

const StyledSliderContainer: IStyledComponent<
  'web',
  StyledSliderContainerProps
> = styled.div<StyledSliderContainerProps>`
  align-items: flex-end;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding-left: ${props => { throw new Error("STUB"); }}px;

  .timeline-container .kg-slider {
    display: none;
  }

  .playback-controls {
    margin-left: 22px;
  }
`;

const ANIMATION_CONTROL_STYLE = {flex: 1, padding: 0, marginTop: 0};

TimeRangeSliderFactory.deps = [
  PlaybackControlsFactory,
  RangeSliderFactory,
  TimeSliderMarkerFactory,
  TimeRangeSliderTimeTitleFactory,
  AnimationControlFactory
];

export function getTimeBinsForInterval(timeBins: TimeBins | undefined, interval: number) {
  if (!timeBins) return {};
  return Object.keys(timeBins).reduce((acc, dataId) => {
      throw new Error("STUB");
  }, {});
}

export default function TimeRangeSliderFactory(
  PlaybackControls: ReturnType<typeof PlaybackControlsFactory>,
  RangeSlider: ReturnType<typeof RangeSliderFactory>,
  TimeSliderMarker: ReturnType<typeof TimeSliderMarkerFactory>,
  TimeRangeSliderTimeTitle: ReturnType<typeof TimeRangeSliderTimeTitleFactory>,
  AnimationControl: ReturnType<typeof AnimationControlFactory>
) {
  const TimeRangeSlider: React.FC<TimeRangeSliderProps> = props => {
      throw new Error("STUB");
  };

  return React.memo(TimeRangeSlider);
}
