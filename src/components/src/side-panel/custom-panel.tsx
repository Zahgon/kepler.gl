// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import {SidePanelItem, SidePanelProps} from '../types';
import {RGBColor} from '@kepler.gl/types';

export type CustomPanelsStaticProps<P> = {
  panels: SidePanelItem[];
  getProps?: (props: SidePanelProps) => P;
};
export type CustomPanelsProps = {
  activeSidePanel: string | null;
  updateTableColor: (dataId: string, newColor: RGBColor) => void;
};

// This is a dummy component that can be replaced to inject more side panel sub panels into the side bar
function CustomPanelsFactory<P>() {
    throw new Error("STUB");
}

export default CustomPanelsFactory;
