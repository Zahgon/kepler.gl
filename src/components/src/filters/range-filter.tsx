// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import RangeSliderFactory from '../common/range-slider';
import {FILTER_VIEW_TYPES} from '@kepler.gl/constants';
import {RangeFilterProps} from './types';

RangeFilterFactory.deps = [RangeSliderFactory];

export default function RangeFilterFactory(RangeSlider: ReturnType<typeof RangeSliderFactory>) {
    throw new Error("STUB");
}
