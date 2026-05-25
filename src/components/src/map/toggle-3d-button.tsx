// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {ComponentType, useCallback, useMemo} from 'react';
import classnames from 'classnames';
import {Cube3d} from '../common/icons';
import {MapControlButton} from '../common/styled-components';
import MapControlTooltipFactory from './map-control-tooltip';
import {MapControls} from '@kepler.gl/types';

Toggle3dButtonFactory.deps = [MapControlTooltipFactory];

interface Toggle3dButtonIcons {
  cube: ComponentType<any>;
}

export type Toggle3dButtonProps = {
  dragRotate: boolean;
  onTogglePerspective: () => void;
  actionIcons: Toggle3dButtonIcons;
  mapControls: MapControls;
};

function Toggle3dButtonFactory(MapControlTooltip) {
    throw new Error("STUB");
}

export default Toggle3dButtonFactory;
