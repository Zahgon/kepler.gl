// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {ComponentType} from 'react';
import styled from 'styled-components';
import {MapIcon} from '../common/icons';
import {StyledExportSection} from '../common/styled-components';
import ErrorDisplay from './error-display';
import {FormattedMessage} from '@kepler.gl/localization';
import {IconProps} from '@kepler.gl/cloud-providers';

const StyledUploader = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
`;

const StyledMapIcon = styled.div`
  color: ${props => { throw new Error("STUB"); }};
  margin-right: 16px;
  margin-top: 4px;
`;

const StyledSvg = styled.svg`
  margin-right: 16px;

  line {
    stroke: ${props => { throw new Error("STUB"); }};
    stroke-width: 4;
    stroke-linecap: square;
    stroke-dasharray: 5 12;
    animation: dash-animation 25s infinite linear;
  }
  circle {
    fill: ${props => { throw new Error("STUB"); }};
  }

  @keyframes dash-animation {
    to {
      stroke-dashoffset: -1000;
    }
  }
`;

const Line = () => { throw new Error("STUB"); };

interface UploadAnimationProps {
  icon?: ComponentType<IconProps> | null;
}

export const UploadAnimation: React.FC<UploadAnimationProps> = props => { throw new Error("STUB"); };

interface StatusPanelProps {
  error?: string | null;
  isLoading?: boolean;
  providerIcon?: ComponentType<IconProps> | null;
}

const StatusPanel: React.FC<StatusPanelProps> = ({error, isLoading, providerIcon}) => { throw new Error("STUB"); };

export default StatusPanel;
