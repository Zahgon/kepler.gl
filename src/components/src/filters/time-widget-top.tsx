// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import styled, {IStyledComponent} from 'styled-components';
import {Clock, Close, ArrowDown, ArrowUp, Gear} from '../common/icons';
import {SelectTextBold, IconRoundSmall, CenterFlexbox} from '../common/styled-components';
import {TimeWidgetTopProps, TopSectionWrapperProps} from './types';
import {TIME_AGGREGATION, AGGREGATION_TYPES} from '@kepler.gl/constants';

const TOP_SECTION_HEIGHT = '36px';

const TopSectionWrapper: IStyledComponent<'web', TopSectionWrapperProps> = styled.div.attrs({
  className: 'time-widget--top'
})<TopSectionWrapperProps>`
  display: flex;
  justify-content: space-between;
  width: 100%;
  color: ${props => { throw new Error("STUB"); }};
  height: ${TOP_SECTION_HEIGHT};

  .animation-control__speed-control {
    margin-right: -12px;

    .animation-control__speed-slider {
      right: calc(0% - 48px);
    }
  }
`;

const StyledTitle = styled(CenterFlexbox)`
  flex-grow: 0;
  color: ${props => { throw new Error("STUB"); }};
  margin-right: 10px;

  .bottom-widget__icon {
    margin-right: 6px;
  }
  .bottom-widget__icon.speed {
    margin-right: 0;
  }
`;

const StyledCenterBox = styled(CenterFlexbox)`
  > div {
    margin-left: 4px;
  }
`;

TimeWidgetTopFactory.deps = [];
function TimeWidgetTopFactory() {
    throw new Error("STUB");
}

export default TimeWidgetTopFactory;
