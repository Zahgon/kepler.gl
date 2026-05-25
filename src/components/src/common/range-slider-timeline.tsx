// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import {CSSProperties} from 'react';
import {ArrowDownFull, TimelineMarker} from '../common/icons';
import {Tooltip} from '../common/styled-components';

const BACKGROUND_LINE_STYLE: CSSProperties = {
  height: '4px',
  backgroundColor: '#1C2233',
  position: 'relative',
  width: '100%',
  marginTop: '20px'
};

const TIMELINE_MARKER_STYLE: CSSProperties = {
  position: 'absolute',
  top: '-8px',
  fill: '#3D4866',
  color: '#3D4866'
};

const containerStyle: CSSProperties = {
  display: 'flex',
  width: '100%',
  height: '24px'
};

const iconWrapperStyle: CSSProperties = {
  marginRight: '8px',
  cursor: 'pointer'
};

const TIMELINE_INDICATOR_STYLE: CSSProperties = {
  position: 'absolute',
  top: '-14px',
  fill: '#C4C4C4',
  color: '#C4C4C4'
};

function RangeSliderTimelineFactory() {
    throw new Error("STUB");
}

export default RangeSliderTimelineFactory;
