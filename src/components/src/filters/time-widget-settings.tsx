// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useEffect, useMemo, useState} from 'react';
import styled from 'styled-components';
import ItemSelector from '../common/item-selector/item-selector';
import FieldSelectorFactory from '../common/field-selector';
import Switch from '../common/switch';
import {ArrowRight} from '../common/icons';
import {
  TIME_AGGREGATION,
  AGGREGATION_TYPES,
  durationMillisecond,
  durationSecond,
  durationMinute,
  durationHour,
  durationDay,
  durationWeek,
  durationMonth,
  durationYear
} from '@kepler.gl/constants';
import {TimeRangeFilter, Field} from '@kepler.gl/types';
import {Datasets} from '@kepler.gl/table';
import {getDefaultTimeFormat} from '@kepler.gl/utils';

const MAX_BINS = 2048;

const INTERVAL_UNITS = [
  {id: 'millisecond', label: 'Millisecond', duration: durationMillisecond},
  {id: 'second', label: 'Second', duration: durationSecond},
  {id: 'minute', label: 'Minute', duration: durationMinute},
  {id: 'hour', label: 'Hour', duration: durationHour},
  {id: 'day', label: 'Day', duration: durationDay},
  {id: 'week', label: 'Week', duration: durationWeek},
  {id: 'month', label: 'Month', duration: durationMonth},
  {id: 'year', label: 'Year', duration: durationYear}
];

const SettingsPanel = styled.div`
  display: flex;
  flex-direction: column;
  padding: 4px 0 8px 0;
  gap: 12px;
`;

const AxisSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const AxisHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  color: ${props => { throw new Error("STUB"); }};
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
`;

const AxisRow = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 25px;
`;

const FieldBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
`;

const FieldLabel = styled.span`
  color: ${props => { throw new Error("STUB"); }};
  font-size: 10px;
  font-weight: 400;
  white-space: nowrap;
`;

const FieldValue = styled.span`
  color: ${props => { throw new Error("STUB"); }};
  font-size: 11px;
  font-weight: 500;
  width: 160px;
  height: 28px;
  display: flex;
  align-items: center;
`;

const SelectorWrapper = styled.div`
  width: 120px;

  .item-selector__dropdown {
    background: ${props => { throw new Error("STUB"); }};
    border-color: ${props => { throw new Error("STUB"); }};
    height: 28px;
    padding: 2px 8px;
    font-size: 11px;
  }
`;

const FieldSelectorWrapper = styled.div`
  width: 160px;

  .item-selector__dropdown {
    background: ${props => { throw new Error("STUB"); }};
    border-color: ${props => { throw new Error("STUB"); }};
    height: 28px;
    padding: 2px 8px;
    font-size: 11px;
  }
`;

type StepInputProps = {
  $hasError?: boolean;
};

const StepInput = styled.input<StepInputProps>`
  width: 48px;
  height: 28px;
  padding: 2px 8px;
  font-size: 11px;
  border-radius: 4px;
  border: 1px solid
    ${props => { throw new Error("STUB"); }};
  background: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  outline: none;

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  -moz-appearance: textfield;

  &:focus {
    border-color: ${props =>
      { throw new Error("STUB"); }};
  }
`;

type UnitSelectorWrapperProps = {
  $hasError?: boolean;
};

const UnitSelectorWrapper = styled.div<UnitSelectorWrapperProps>`
  width: 110px;

  .item-selector__dropdown {
    background: ${props => { throw new Error("STUB"); }};
    border-color: ${props =>
      { throw new Error("STUB"); }};
    height: 28px;
    padding: 2px 8px;
    font-size: 11px;
  }
`;

const IntervalGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 3px;
`;

const ErrorMessage = styled.span`
  color: ${props => { throw new Error("STUB"); }};
  font-size: 10px;
  white-space: nowrap;
`;

const SwitchBlock = styled.div`
  display: flex;
  align-items: center;
  height: 28px;
`;

type DisabledOverlayProps = {
  $disabled?: boolean;
};

const DisabledBlock = styled.div<DisabledOverlayProps>`
  opacity: ${props => { throw new Error("STUB"); }};
  pointer-events: ${props => { throw new Error("STUB"); }};
`;

export type TimeWidgetSettingsProps = {
  filter: TimeRangeFilter;
  datasets: Datasets;
  setFilterPlot: (newProp: any, valueIndex?: number) => void;
};

function parseInterval(intervalId: string | undefined): {step: number; unit: string} {
    throw new Error("STUB");
}

TimeWidgetSettingsFactory.deps = [FieldSelectorFactory];

function TimeWidgetSettingsFactory(FieldSelector: ReturnType<typeof FieldSelectorFactory>) {
    throw new Error("STUB");
}

export default TimeWidgetSettingsFactory;
