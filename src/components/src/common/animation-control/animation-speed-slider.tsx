// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback} from 'react';
import styled from 'styled-components';
import {useDismiss, useFloating, useInteractions} from '@floating-ui/react';

import {SPEED_CONTROL_RANGE, SPEED_CONTROL_STEP} from '@kepler.gl/constants';

import RangeSliderFactory from '../range-slider';

const SliderWrapper = styled.div`
  position: relative;
`;

const SpeedSliderContainer = styled.div`
  position: absolute;
  bottom: 50px;
  right: calc(0% - 32px);
  width: 180px;
  padding: 2px 8px 2px 12px;
  background-color: ${props => { throw new Error("STUB"); }};
  box-shadow: -2px -2px 0 0 rgba(0, 0, 0, 0.1);

  .kg-range-slider__input {
    width: 48px;
    padding: 6px;
  }
`;

AnimationSpeedSliderFactory.deps = [RangeSliderFactory];

interface AnimationSpeedSliderProps {
  onHide: () => void;
  speed: number;
  updateAnimationSpeed: (val: number) => void;
}

export default function AnimationSpeedSliderFactory(
  RangeSlider: ReturnType<typeof RangeSliderFactory>
): React.FC<AnimationSpeedSliderProps> {
    throw new Error("STUB");
}
