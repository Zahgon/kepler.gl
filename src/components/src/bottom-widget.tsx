// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {forwardRef, useMemo, useCallback} from 'react';
import styled, {withTheme, IStyledComponent} from 'styled-components';

import {FILTER_VIEW_TYPES, EXPORT_VIDEO_ID} from '@kepler.gl/constants';
import {hasPortableWidth, isSideFilter, mergeFilterWithTimeline} from '@kepler.gl/utils';
import {media, breakPointValues} from '@kepler.gl/styles';
import {TimeRangeFilter} from '@kepler.gl/types';

import TimeWidgetFactory from './filters/time-widget';
import {bottomWidgetSelector} from './kepler-gl';
import FilterAnimationControllerFactory from './filter-animation-controller';
import LayerAnimationControllerFactory from './layer-animation-controller';
import AnimationControlFactory from './common/animation-control/animation-control';
import {BaseComponentProps} from './types';

const maxWidth = 1080;

export type BottomWidgetContainerProps = BaseComponentProps & {
  $hasPadding?: boolean;
  width: number;
  ref: React.ForwardedRef<HTMLDivElement>;
};

const BottomWidgetContainer: IStyledComponent<
  'web',
  BottomWidgetContainerProps
> = styled.div<BottomWidgetContainerProps>`
  display: flex;
  flex-direction: column;
  padding-top: ${props => { throw new Error("STUB"); }}px;
  padding-right: ${props => { throw new Error("STUB"); }}px;
  padding-bottom: ${props => { throw new Error("STUB"); }}px;
  padding-left: ${props => { throw new Error("STUB"); }}px;
  pointer-events: none !important; /* prevent padding from blocking input */
  & > * {
    /* all children should allow input */
    pointer-events: all;
  }
  width: ${props => { throw new Error("STUB"); }}px;
  z-index: 1;
  ${media.portable`padding: 0;`}
`;

export type BottomWidgetProps = {
  rootRef: React.ForwardedRef<HTMLDivElement>;
  containerW: number;
} & ReturnType<typeof bottomWidgetSelector>;
type ThemeProp = {
  theme: any;
};
type BottomWidgetThemedProps = BottomWidgetProps & ThemeProp;

BottomWidgetFactory.deps = [
  TimeWidgetFactory,
  AnimationControlFactory,
  FilterAnimationControllerFactory,
  LayerAnimationControllerFactory
];

/* eslint-disable complexity */
export default function BottomWidgetFactory(
  TimeWidget: ReturnType<typeof TimeWidgetFactory>,
  AnimationControl: ReturnType<typeof AnimationControlFactory>,
  FilterAnimationController: ReturnType<typeof FilterAnimationControllerFactory>,
  LayerAnimationController: ReturnType<typeof LayerAnimationControllerFactory>
): React.FC<BottomWidgetThemedProps> {
    throw new Error("STUB");
}
/* eslint-enable complexity */
