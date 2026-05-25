// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useMemo, useState} from 'react';
import styled from 'styled-components';

export const ELEVATION_SECTION_TYPE = 'elevation-section';

import {Effect, EffectParameterDescription, EffectUpdateProps} from '@kepler.gl/types';

import {VertThreeDots} from '../common/icons';
import {Tooltip} from '../common/styled-components';
import RangeSliderFactory from '../common/range-slider';

const StyledCollapsibleSectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  margin-bottom: 4px;
  &:hover {
    .effect-section__title {
      color: ${props => { throw new Error("STUB"); }};
    }
    .effect-section__dots {
      color: ${props => { throw new Error("STUB"); }};
    }
  }
`;

const StyledElevationSectionTitle = styled.div`
  border-left: ${props => { throw new Error("STUB"); }} solid
    ${props => { throw new Error("STUB"); }};
  line-height: 12px;
  padding-left: ${props => { throw new Error("STUB"); }};
  font-size: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  font-weight: 500;
  letter-spacing: 0.2px;
  text-transform: capitalize;
`;

const StyledDotsWrapper = styled.div`
  display: flex;
  align-items: center;
  color: ${props => { throw new Error("STUB"); }};
`;

const StyledCollapsibleContent = styled.div<{$collapsed: boolean}>`
  overflow: hidden;
  max-height: ${props => { throw new Error("STUB"); }};
  transition: max-height 0.3s ease-out;
  padding-left: ${props =>
    { throw new Error("STUB"); }};
`;

const StyledDisabledSlider = styled.div<{$disabled: boolean}>`
  ${props =>
    { throw new Error("STUB"); }}
`;

const RegularOuterWrapper = styled.div.attrs({
  className: 'effect-configurator__pp-section'
})`
  margin-bottom: 8px;
`;

const RegularSectionTitleWrapper = styled.div.attrs({
  className: 'effect-configurator__pp-section-title'
})`
  font-size: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  text-transform: capitalize;
  margin-bottom: -3px;
`;

const RegularSliderWrapper = styled.div.attrs({
  className: 'effect-configurator__pp-section-control'
})`
  height: 32px;
  .kg-range-slider__input {
    height: 32px;
    text-align: center;
    padding: 3px 6px;
  }
  .kg-slider {
    padding-left: 6px;
  }
  .kg-range-slider {
    padding: 0px !important;
  }
`;

const StyledCheckboxWrapper = styled.div.attrs({
  className: 'effect-configurator__pp-section-checkbox'
})`
  display: flex;
  align-items: center;
  cursor: pointer;
`;

const StyledCheckbox = styled.input`
  margin-right: 6px;
  cursor: pointer;
  accent-color: ${props => { throw new Error("STUB"); }};
`;

const StyledCheckboxLabel = styled.label`
  font-size: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  cursor: pointer;
  white-space: nowrap;
`;

const StyledHintTooltip = styled(Tooltip)`
  &.__react_component_tooltip {
    max-width: 220px;
    white-space: normal;
    line-height: 1.4;
    text-align: left;
  }
`;

const StyledHintIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  margin-left: 6px;
  border-radius: 50%;
  font-size: 9px;
  font-weight: 600;
  line-height: 1;
  color: ${props => { throw new Error("STUB"); }};
  border: 1px solid ${props => { throw new Error("STUB"); }};
  cursor: help;
  &:hover {
    color: ${props => { throw new Error("STUB"); }};
    border-color: ${props => { throw new Error("STUB"); }};
  }
`;

const COMMON_SLIDER_PROPS = {
  showInput: true,
  isRanged: false,
  step: 0.001,
  label: 'value'
};

export type SurfaceFogElevationSectionProps = {
  effect: Effect;
  updateEffectConfig: (
    e: Event | null | undefined,
    id: string,
    config: Partial<EffectUpdateProps>
  ) => void;
  RangeSlider: ReturnType<typeof RangeSliderFactory>;
};

SurfaceFogElevationSectionFactory.deps = [RangeSliderFactory];

export default function SurfaceFogElevationSectionFactory(
  RangeSlider: ReturnType<typeof RangeSliderFactory>
): React.FC<Omit<SurfaceFogElevationSectionProps, 'RangeSlider'>> {
    throw new Error("STUB");
}
