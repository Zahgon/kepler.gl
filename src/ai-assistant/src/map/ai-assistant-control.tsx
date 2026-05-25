// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, ComponentType} from 'react';
import {MapControls} from '@kepler.gl/types';
import AiStar from '../icons/ai-star';
import {MapControlButton, MapControlTooltipFactory} from '@kepler.gl/components';

type AiAssistantControlIcons = {
  aiAssistantIcon: ComponentType<{
    height?: string;
    width?: string;
    className?: string;
    style?: React.CSSProperties;
  }>;
};

/**
 * AiAssistantControlProps
 * @param mapControls MapControls from kepler.gl
 * @param onToggleMapControl (control: string) => void
 * @param actionIcons AiAssistantControlIcons
 * @returns
 */
export type AiAssistantControlProps = {
  mapControls: MapControls;
  onToggleMapControl: (control: string) => void;
  actionIcons: AiAssistantControlIcons;
};

AiAssistantControlFactory.deps = [MapControlTooltipFactory];

/**
 * AiAssistantControlFactory
 * @param MapControlTooltip
 * @returns
 */
export default function AiAssistantControlFactory(
  MapControlTooltip: ReturnType<typeof MapControlTooltipFactory>
): React.FC<AiAssistantControlProps> {
    throw new Error("STUB");
}
