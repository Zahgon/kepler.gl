// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useMemo} from 'react';
import {injectIntl, IntlShape} from 'react-intl';
import styled from 'styled-components';
import moment from 'moment-timezone';
import SunCalc from 'suncalc';

import {MapState} from '@kepler.gl/types';
import {FormattedMessage} from '@kepler.gl/localization';
import {clamp} from '@kepler.gl/utils';
import {
  LIGHT_AND_SHADOW_EFFECT_TIME_MODES,
  LightAndShadowEffectTimeMode,
  DEFAULT_TIMEZONE
} from '@kepler.gl/constants';
import {mapStateLens} from '@kepler.gl/reducers';

import {withState} from '../injector';
import {StyledDatePicker as DatePicker, Tooltip} from '../common/styled-components';
import Checkbox from '../common/checkbox';
import Button from '../common/data-table/button';
import {LocationMarker, Calendar, Clock, Globe} from '../common/icons';
import TimezoneSelectorFactory from './timezone-selector';
import EffectTimeSliderFactory from './effect-time-slider';
import EffectTimeSelectorFactory from './effect-time-selector';

const DAY_MILISECONDS = 1000 * 60 * 60 * 24;

export type EffectTimeConfiguratorProps = {
  timestamp: number;
  timezone: string;
  timeMode: LightAndShadowEffectTimeMode;
  onChange: (parameters: {
    timestamp?: number | null;
    timezone?: string;
    timeMode?: LightAndShadowEffectTimeMode;
  }) => void;
};

type StyledWrapperProps = {disabled?: boolean; $marginBottom?: number};
const StyledWrapper = styled.div<StyledWrapperProps>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${props => { throw new Error("STUB"); }}px;
  ${props => { throw new Error("STUB"); }}
`;

type SliderWrapperProps = {disabled?: boolean};
const SliderWrapper = styled.div<SliderWrapperProps>`
  margin-top: 13px;
  margin-bottom: 12px;
  ${props => { throw new Error("STUB"); }}
`;

const StyledButton = styled(Button)`
  color: ${props => { throw new Error("STUB"); }};
  background-color: ${props => { throw new Error("STUB"); }};
  height: 32px;
  width: 32px;
  padding: 5px;
  border-radius: 4px;
  justify-content: center;
  &:hover {
    color: ${props => { throw new Error("STUB"); }};
    background-color: ${props => { throw new Error("STUB"); }};
  }
`;

const StyledRadio = styled(Checkbox)`
  .kg-checkbox__label {
    font-family: ${props => { throw new Error("STUB"); }};
    font-size: ${props => { throw new Error("STUB"); }};
  }
  .kg-checkbox__label:before {
    background: transparent;
    border-color: ${props => { throw new Error("STUB"); }};
  }
  input:checked + .kg-checkbox__label:before {
    border-color: ${props => { throw new Error("STUB"); }};
  }
  .kg-checkbox__label:after {
    background-color: ${props => { throw new Error("STUB"); }};
  }
`;

const StyledEffectTimeConfigurator = styled.div`
  margin-bottom: 8px;
  margin-top: 3px;
`;

const StyledDatePicker = styled.div`
  .react-date-picker--open .react-date-picker__wrapper .react-date-picker__inputGroup {
    border: 1px solid ${props => { throw new Error("STUB"); }};
    border-radius: 4px 4px 0px 0px !important;
  }
  .react-calendar__navigation__prev2-button,
  .react-calendar__navigation__next2-button {
    display: none;
  }
  .react-calendar__navigation__label {
    position: absolute;
    top: 20px;
  }
  .react-calendar__navigation__arrow {
    position: absolute;
    top: 18px;
    font-size: 16px;
  }
  .react-calendar__navigation__prev-button {
    right: 36px;
  }
  .react-calendar__navigation__next-button {
    right: 12px;
  }
`;

type WithIconWrapperProps = {width?: string};
const WithIconWrapper = styled.div<WithIconWrapperProps>`
  position: relative;
  ${props => { throw new Error("STUB"); }}
`;

const StyledExtraIcon = styled.div`
  position: absolute;
  top: 0px;
  left: 8px;
  width: 0px;
  height: 32px;
  color: ${props => { throw new Error("STUB"); }};
  pointer-events: none;
`;

type TextBlockProps = {
  width?: string;
};
const TextBlock = styled.div<TextBlockProps>`
  color: ${props => { throw new Error("STUB"); }};
  width: ${props => { throw new Error("STUB"); }};
  font-size: ${props => { throw new Error("STUB"); }};
`;

/**
 * Converts date, time and timezone into a UTC timestamp.
 * @param dateStr Date string in YYYY-MM-DD format.
 * @param timeStr Time string in HH:MM format.
 * @param timezone Timezone name.
 * @returns Timestamp or null if case of bad inputs.
 */
const getTimestamp = (dateStr: string, timeStr: string, timezone: string): number | null => {
    throw new Error("STUB");
};

/**
 * Converts time of the day into [0, 1] range
 * @param date
 * @returns
 */
const getDayRatio = (date: moment.Moment) => {
    throw new Error("STUB");
};

EffectTimeConfiguratorFactory.deps = [
  TimezoneSelectorFactory,
  EffectTimeSliderFactory,
  EffectTimeSelectorFactory
];

export default function EffectTimeConfiguratorFactory(
  TimezoneSelector: ReturnType<typeof TimezoneSelectorFactory>,
  EffectTimeSlider: ReturnType<typeof EffectTimeSliderFactory>,
  EffectTimeSelector: ReturnType<typeof EffectTimeSelectorFactory>
): React.FC<EffectTimeConfiguratorProps> {
    throw new Error("STUB");
}
