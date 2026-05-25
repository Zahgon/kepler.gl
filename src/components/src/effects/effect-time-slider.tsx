// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import styled from 'styled-components';

import RangeSliderFactory from '../common/range-slider';
import {Sun, Moon, Sunset, Sunrise} from '../common/icons';

export type EffectTimeSliderConfig = {
  dawn: number;
  sunrise: number;
  sunset: number;
  dusk: number;
  sunriseTime: string;
  sunsetTime: string;
};

export type UIBlock = {
  type: string;
  width: number;
  center: number;
  start: number;
  end: number;
  text?: string;
  TopRowIcon?: React.ElementType<any>;
  BottomRowIcon?: React.ElementType<any>;
};

export type EffectTimeSliderProps = {
  value: number;
  onChange: (number) => void;
  config: EffectTimeSliderConfig;
};

const TimeSliderWrapper = styled.div`
  width: 100%;
  height: 48px;
`;

const TopRowWrapper = styled.div`
  width: 100%;
  height: 32px;
  display: flex;
  position: relative;
  align-items: center;

  .day {
    background-color: ${props => { throw new Error("STUB"); }};
  }
  .night {
    background-color: ${props => { throw new Error("STUB"); }};
  }
  .sunrise,
  .sunset {
    background-color: ${props => { throw new Error("STUB"); }};
  }
  .inline_icon__day {
    color: ${props => { throw new Error("STUB"); }};
  }
  .inline_icon__night {
    color: ${props => { throw new Error("STUB"); }};
  }
`;

const BottomRowWrapper = styled.div`
  position: relative;
  height: 16px;
  .bottom_icon__sunrise,
  .bottom_icon__sunset {
    color: ${props => { throw new Error("STUB"); }};
  }
`;

type BackgroundBlockProps = {width: string};
const BackgroundBlock = styled.div<BackgroundBlockProps>`
  margin: 0px;
  padding: 0px;
  width: ${props => { throw new Error("STUB"); }};
  height: 24px;
  pointer-events: none;
`;

type StyledIconProps = {left: number};
const StyledIcon = styled.div<StyledIconProps>`
  position: absolute;
  top: 0px;
  left: calc(${props => { throw new Error("STUB"); }}% - 8px);
  height: 32px;
  pointer-events: none;
`;

type StyledBottomIconProps = {left: number};
const StyledBottomIcon = styled.div<StyledBottomIconProps>`
  position: absolute;
  top: 0px;
  left: calc(${props => { throw new Error("STUB"); }}% - 27px);
  height: 12px;
  pointer-events: none;
  margin-top: 1px;
  display: flex;
  align-items: flex-end;
`;

const RangeSliderWrapper = styled.div`
  position: absolute;
  width: 100%;
  .kg-slider {
    padding-left: 6px;
  }
  .kg-range-slider {
    padding: 0px !important;
    background-color: transparent;
  }
  .kg-range-slider__bar {
    background-color: transparent;
  }
  .kg-range-slider__handle {
    height: 32px;
    width: 8px;
    margin-top: -14px;
    align-items: center;
    display: flex;
    justify-content: center;
  }
  .kg-range-slider__handle::after {
    margin-left: 1px;
  }
  .kg-range-slider__input {
    height: 32px;
    text-align: center;
    padding: 3px 6px;
  }
`;

const Text = styled.div`
  margin-left: 3px;
  font-size: 10px;
  line-height: 11px;
  white-space: nowrap;
`;

const MODES = {
  sunrise: 'sunrise',
  day: 'day',
  sunset: 'sunset',
  night: 'night'
};

/**
 * Generate rendering blocks for each part of the day.
 */
export function getUIBlocks(config: EffectTimeSliderConfig): UIBlock[] {
    throw new Error("STUB");
}

EffectTimeSliderFactory.deps = [RangeSliderFactory];

export default function EffectTimeSliderFactory(
  RangeSlider: ReturnType<typeof RangeSliderFactory>
) {
    throw new Error("STUB");
}
