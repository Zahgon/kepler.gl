// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, ComponentType} from 'react';
import {MapControls} from '@kepler.gl/types';
import {getApplicationConfig} from '@kepler.gl/utils';
import {AnnotationText} from '../../common/icons';
import {MapControlButton} from '../../common/styled-components';
import MapControlTooltipFactory from '../map-control-tooltip';

interface AnnotationControlIcons {
  annotationIcon: ComponentType<any>;
}

export type AnnotationControlProps = {
  mapControls: MapControls;
  onToggleMapControl: (control: string) => void;
  actionIcons?: AnnotationControlIcons;
};

AnnotationControlFactory.deps = [MapControlTooltipFactory];

export default function AnnotationControlFactory(
  MapControlTooltip: ReturnType<typeof MapControlTooltipFactory>
): React.FC<AnnotationControlProps> {
    throw new Error("STUB");
}
