// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useMemo} from 'react';
import styled from 'styled-components';
import {injectIntl, IntlShape} from 'react-intl';

import {LIGHT_AND_SHADOW_EFFECT} from '@kepler.gl/constants';
import {isNumber} from '@kepler.gl/utils';
import {Effect, EffectUpdateProps} from '@kepler.gl/types';

import RangeSliderFactory from '../common/range-slider';
import {ArrowDownSmall} from '../common/icons';
import {Tooltip} from '../common/styled-components';
import EffectTimeConfiguratorFactory from './effect-time-configurator';
import CompactColorPicker from './compact-color-picker';
import SurfaceFogElevationSectionFactory, {ELEVATION_SECTION_TYPE} from './surface-fog-section';

export type EffectConfiguratorProps = {
  effect: Effect;
  updateEffectConfig: (
    e: Event | null | undefined,
    id: string,
    config: Partial<EffectUpdateProps>
  ) => void;
};

const StyledEffectConfigurator = styled.div.attrs({
  className: 'effect-panel__config'
})`
  position: relative;
  margin: ${props => { throw new Error("STUB"); }};
  padding: ${props => { throw new Error("STUB"); }};
`;

export const PanelLabelWrapper = styled.div.attrs({
  className: 'side-panel-panel__label-wrapper'
})`
  display: flex;
  align-items: self-start;
  margin-bottom: 11px;

  .side-panel-panel__label {
    margin-top: 2px;
    margin-bottom: 0px;
  }
`;

export const StyledColorSelectorWrapper = styled.div`
  margin-right: 5px;
  margin-left: 5px;
  margin-bottom: 6px;
  margin-top: 2px;
`;

const StyledVerticalSeparator = styled.div`
  height: 1px;
  background-color: ${props => { throw new Error("STUB"); }};
  margin-top: 20px;
  margin-bottom: 20px;
  margin-left: -20px;
`;

type StyledWrapperProps = {
  $marginBottom?: number;
};
const StyledWrapper = styled.div<StyledWrapperProps>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${props => { throw new Error("STUB"); }}px;
`;

const StyledConfigSection = styled.div`
  display: flex;
  flex-direction: column;
`;

const SectionTitle = styled.div`
  font-size: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  margin-bottom: 5px;
  text-transform: capitalize;
`;

const SectionSubTitle = styled.div`
  font-size: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  margin-bottom: 8px;
  margin-left: 6px;
`;

const StyleSliderWrapper = styled.div`
  align-self: flex-start;
  width: 199px;
  height: 32px;
  display: flex;
  align-items: center;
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

const StyledColorCheckboxRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const COMMON_SLIDER_PROPS = {
  showInput: true,
  isRanged: false,
  step: 0.001,
  label: 'value'
};

type EffectParameterDescriptionFlattened = {
  name: string;
  type?: 'number' | 'array' | 'color' | 'checkbox';
  label?: string | false | (string | false)[];
  tooltip?: string;
  min: number;
  max: number;
  defaultValue?: number | number[] | boolean;
  index?: number;
};

EffectConfiguratorFactory.deps = [
  RangeSliderFactory,
  EffectTimeConfiguratorFactory,
  SurfaceFogElevationSectionFactory
];

export default function EffectConfiguratorFactory(
  RangeSlider: ReturnType<typeof RangeSliderFactory>,
  EffectTimeConfigurator: ReturnType<typeof EffectTimeConfiguratorFactory>,
  SurfaceFogElevationSection: ReturnType<typeof SurfaceFogElevationSectionFactory>
): React.FC<EffectConfiguratorProps> {
    throw new Error("STUB");
}
