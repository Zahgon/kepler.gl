// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import {Tooltip} from '../common/styled-components';
import {FormattedMessage} from '@kepler.gl/localization';
import {SYNC_TIMELINE_MODES} from '@kepler.gl/constants';
import IconButton from './icon-button';

export type SyncTimelineAnimationItem = {
  id: string;
  content: React.ElementType;
  tooltip: string;
};

export type SyncTimelineControlProps = {
  syncTimelineMode: string;
  setFilterSyncTimelineMode: (id: string) => void;
  syncTimelineAnimationItems: SyncTimelineAnimationItem[];
  btnStyle: Record<string, any>;
};

export const SYNC_TIMELINE_ANIMATION_ITEMS: Record<
  string,
  {
    id: number;
    content: React.ElementType;
    tooltip: string;
  }
> = {
  [SYNC_TIMELINE_MODES.start]: {
    id: SYNC_TIMELINE_MODES.start,
    content: () => { throw new Error("STUB"); },
    tooltip: 'tooltip.syncTimelineStart'
  },
  [SYNC_TIMELINE_MODES.end]: {
    id: SYNC_TIMELINE_MODES.end,
    content: () => { throw new Error("STUB"); },
    tooltip: 'tooltip.syncTimelineEnd'
  }
};

function SyncTimelineControlFactory() {
    throw new Error("STUB");
}

export default SyncTimelineControlFactory;
