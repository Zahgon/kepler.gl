// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useRef} from 'react';
import styled from 'styled-components';

const Wrapper = styled.div`
  display: inline-block;
  color: ${props => { throw new Error("STUB"); }};
  font-size: 12px;
  text-decoration: underline;

  &:hover {
    cursor: pointer;
    font-weight: 500;
  }
`;
const inputStyle = {display: 'none'};

interface UploadButtonProps {
  onUpload: (files: FileList, event: any) => void;
  children?: React.ReactNode;
}

/*
Inspired by https://github.com/okonet/react-dropzone/blob/master/src/index.js
*/
/** @type {typeof import('./upload-button').UploadButton} */
const UploadButton: React.FC<UploadButtonProps> = ({onUpload, children}) => {
    throw new Error("STUB");
};

export default UploadButton;
