// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled from 'styled-components';

/** @typedef {import('./progress-bar').ProgressBarProps} ProgressBarProps */

interface StyledBarProps {
  barColor?: string;
}

const StyledBar = styled.span.attrs({
  className: 'progress-bar__bar'
})<StyledBarProps>`
  background-color: ${props => { throw new Error("STUB"); }};
  /* transition: width 200ms; */
  display: block;
`;

interface StyledTrackProps {
  trackColor?: string;
}

const StyledTrack = styled.div.attrs({
  className: 'progress-bar'
})<StyledTrackProps>`
  background-color: ${props => { throw new Error("STUB"); }};
`;

export type ProgressBarProps = {
  percent: string;
  height?: number;
  isLoading: boolean;
  barColor: string;
  trackColor?: string;
  theme: any;
};

/** @type {React.FunctionComponent<ProgressBarProps>} */
const ProgressBar = ({
  percent,
  height = 4,
  isLoading,
  barColor,
  trackColor,
  theme
}: ProgressBarProps) => { throw new Error("STUB"); };

export default ProgressBar;
