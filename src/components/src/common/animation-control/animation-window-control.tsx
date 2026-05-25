// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback} from 'react';
import {FormattedMessage} from '@kepler.gl/localization';
import {ReactComponentLike} from 'prop-types';
import IconButton from '../icon-button';
import {Tooltip} from '../styled-components';

export interface AnimationItem {
  id: string;
  icon: ReactComponentLike;
  tooltip: string;
}
interface AnimationWindowControlProps {
  animationWindow?: string;
  setFilterAnimationWindow: (id: string) => void;
  toggleAnimationWindowControl: () => void;
  height?: string;
  animationItems: {[key: string]: AnimationItem};
  btnStyle;
  showAnimationWindowControl: boolean;
}

function AnimationWindowControlFactory(): React.FC<AnimationWindowControlProps> {
    throw new Error("STUB");
}

export default AnimationWindowControlFactory;
