// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import ErrorBoundary from '../common/error-boundary';
import NotificationItemFactory from '../notification-panel/notification-item';
const NotificationItem = NotificationItemFactory();

interface ErrorDisplayProps {
  error: string;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({error}) => {
    throw new Error("STUB");
};

export default ErrorDisplay;
