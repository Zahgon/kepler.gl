// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {ReactElement, JSXElementConstructor} from 'react';
import {FormattedMessage} from '@kepler.gl/localization';
import TippyTooltip from '../common/tippy-tooltip';

export type MapControlTooltipProps = {
  id: string;
  message: string;
  children?: ReactElement<any, string | JSXElementConstructor<any>>;
};

function MapControlTooltipFactory() {
    throw new Error("STUB");
}

export default MapControlTooltipFactory;
