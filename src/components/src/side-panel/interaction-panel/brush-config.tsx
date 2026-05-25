// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import RangeSliderFactory from '../../common/range-slider';

import {PanelLabel, SidePanelSection} from '../../common/styled-components';
import {BRUSH_CONFIG} from '@kepler.gl/reducers';
import {FormattedMessage} from '@kepler.gl/localization';

BrushConfigFactory.deps = [RangeSliderFactory];

type BrushConfigProps = {
  config: {
    size: number;
  };
  onChange: (config: {size: number}) => void;
};

function BrushConfigFactory(RangeSlider: ReturnType<typeof RangeSliderFactory>) {
    throw new Error("STUB");
}

export default BrushConfigFactory;
