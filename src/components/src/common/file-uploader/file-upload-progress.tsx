// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled, {withTheme} from 'styled-components';
import classnames from 'classnames';
import ProgressBar from '../progress-bar';
import {TruncatedTitleText} from '../styled-components';
import {getError} from '@kepler.gl/utils';
import {FileLoadingProgress} from '@kepler.gl/types';

const StyledFileProgress = styled.div.attrs(props => { throw new Error("STUB"); })`
  color: ${props => { throw new Error("STUB"); }};
  font-size: 12px;
  margin-top: 12px;
  border-image: initial;
  padding: 8px 12px;

  .top-row {
    display: flex;
    justify-content: space-between;
  }

  .file-name {
    font-weight: 500;
  }
  .middle-row {
    margin-top: 6px;
  }
  .bottom-row {
    margin-top: 6px;
    text-align: start;
  }
`;

const StyledProgressWrapper = styled.div.attrs({
  className: 'file-upload__progress__wrapper'
})`
  width: 400px;
`;

const StyledContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
`;

const formatPercent = percent => `${Math.floor(percent * 100)}%`;

interface UploadProgressProps {
  message?: string;
  fileName?: string;
  percent: number;
  error?: any;
  theme: any;
}

/**
 * @param {object} params
 * @param {string} params.message
 * @param {string} params.fileName
 * @param {number} params.percent
 * @param {any} params.error
 * @param {object} params.theme
 */
const UploadProgress = ({message, fileName, percent, error, theme}: UploadProgressProps) => {
    throw new Error("STUB");
};

type FileUploadProgressProps = {
  fileLoadingProgress: FileLoadingProgress;
  theme: any;
};

const FileUploadProgress: React.FC<FileUploadProgressProps> = ({
  fileLoadingProgress,
  theme
}: FileUploadProgressProps) => { throw new Error("STUB"); };

export default withTheme(FileUploadProgress) as React.FC<FileUploadProgressProps>;
