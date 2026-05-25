// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback} from 'react';
import {ANIMATION_WINDOW} from '@kepler.gl/constants';
import {AnimationConfig, Timeline} from '@kepler.gl/types';
import {snapToMarks, getTimelineFromAnimationConfig} from '@kepler.gl/utils';
import {toArray} from '@kepler.gl/common-utils';
import AnimationControllerFactory from './common/animation-control/animation-controller';

interface LayerAnimationControllerProps {
  animationConfig: AnimationConfig;
  setLayerAnimationTime: (x: number) => void;
  children?: (
    isAnimating: boolean | undefined,
    startAnimation: () => void,
    pauseAnimation: () => void,
    resetAnimation: () => void,
    timeline: Timeline | undefined,
    setTimelineValue: (x: number | number[]) => void
  ) => React.ReactElement | null;
}

LayerAnimationControllerFactory.deps = [AnimationControllerFactory];

function LayerAnimationControllerFactory(
  AnimationController: ReturnType<typeof AnimationControllerFactory>
) {
    throw new Error("STUB");
}

export default LayerAnimationControllerFactory;
