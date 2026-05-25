// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, ComponentType} from 'react';

import {MapControls} from '@kepler.gl/types';

import {MagicWand} from '../../common/icons';
import {MapControlButton} from '../../common/styled-components';
import MapControlTooltipFactory from '../map-control-tooltip';

interface EffectControlIcons {
  effectsIcon: ComponentType<any>;
}

export type EffectControlProps = {
  mapControls: MapControls;
  onToggleMapControl: (control: string) => void;
  actionIcons: EffectControlIcons;
};

EffectControlFactory.deps = [MapControlTooltipFactory];

export default function EffectControlFactory(
  MapControlTooltip: ReturnType<typeof MapControlTooltipFactory>
): React.FC<EffectControlProps> {
    throw new Error("STUB");
}
