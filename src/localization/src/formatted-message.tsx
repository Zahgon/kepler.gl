// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import {FormattedMessage} from 'react-intl';

type EnhancedFormattedMessageProps = {
  id: string;
  defaultMessage?: string;
  defaultValue?: string;
  values?: {
    [key: string]: string | number | null;
  };
  children?: () => React.ReactElement;
};

const EnhancedFormattedMessage: React.FC<EnhancedFormattedMessageProps> = props => { throw new Error("STUB"); };

export default EnhancedFormattedMessage;
