// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useState, useCallback} from 'react';
import styled, {IStyledComponent} from 'styled-components';
import classnames from 'classnames';
import {Reset, Play, Pause, Save, Speed, AnchorWindow, FreeWindow} from '../icons';
import {ANIMATION_WINDOW} from '@kepler.gl/constants';
import {Filter, TimeRangeFilter} from '@kepler.gl/types';
import AnimationSpeedSliderFactory from './animation-speed-slider';
import WindowActionControlFactory from './window-action-control';
import AnimationWindowControlFactory, {AnimationItem} from './animation-window-control';
import ResetControlFactory from './reset-control';
import PlayControlFactory from './play-control';
import SpeedControlFactory from './speed-control';
import ExportVideoControlFactory from './export-video-control';
import {BaseComponentProps} from '../../types';

const DEFAULT_BUTTON_HEIGHT = '20px';

export type StyledAnimationControlsProps = BaseComponentProps & {
  width?: number;
};

const StyledAnimationControls: IStyledComponent<
  'web',
  StyledAnimationControlsProps
> = styled.div<StyledAnimationControlsProps>`
  display: flex;
  position: relative;
  width: ${props => { throw new Error("STUB"); }}px;
  &.disabled {
    opacity: 0.4;
    pointer-events: none;
  }
`;

const DEFAULT_ICONS = {
  /* eslint-disable react/display-name */
  reset: () => { throw new Error("STUB"); },
  play: () => { throw new Error("STUB"); },
  pause: () => { throw new Error("STUB"); },
  export: () => { throw new Error("STUB"); },
  /* eslint-enable react/display-name */
  speed: () => { throw new Error("STUB"); },
  animationFree: FreeWindow,
  animationIncremental: AnchorWindow
};

function nop() {
    throw new Error("STUB");
}

const DEFAULT_ANIMATE_ITEMS = {
  [ANIMATION_WINDOW.free]: {
    id: ANIMATION_WINDOW.free,
    icon: DEFAULT_ICONS.animationFree,
    tooltip: 'tooltip.animationByWindow'
  },
  [ANIMATION_WINDOW.incremental]: {
    id: ANIMATION_WINDOW.incremental,
    icon: DEFAULT_ICONS.animationIncremental,
    tooltip: 'tooltip.animationByIncremental'
  }
};
export interface PlaybackControlsProps {
  filter?: Filter;
  isAnimatable?: boolean;
  isAnimating?: boolean;
  width?: number;
  speed: number;
  animationWindow?: null | TimeRangeFilter['animationWindow'];
  setFilterAnimationWindow?: (id: string) => void;
  updateAnimationSpeed?: (idx: number, speed: number) => void;
  pauseAnimation?: () => void;
  resetAnimation?: () => void;
  startAnimation: () => void;
  exportAnimation?: () => void;
  playbackIcons?: Record<string, React.FC<{height: number}>>;
  animationItems?: {[key: string]: AnimationItem};
  buttonStyle?: string;
  buttonHeight?: string;
  playbackActionItems?: React.FC[];
  className?: string;
}

PlaybackControlsFactory.deps = [
  // keeping this for backwards compatibility but we can decide to drop it later
  AnimationSpeedSliderFactory,
  WindowActionControlFactory,
  AnimationWindowControlFactory,
  ResetControlFactory,
  PlayControlFactory,
  ExportVideoControlFactory
];

function PlaybackControlsFactory(
  AnimationSpeedSlider: ReturnType<typeof AnimationSpeedSliderFactory>,
  WindowActionControl,
  AnimationWindowControl,
  ResetControl,
  PlayControl,
  ExportVideoControl
) {
    throw new Error("STUB");
}

export default PlaybackControlsFactory;
