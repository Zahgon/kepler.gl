// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {Dispatch, FC, useCallback, useEffect, useRef, useState} from 'react';
import styled from 'styled-components';
import {$isLinkNode, TOGGLE_LINK_COMMAND} from '@lexical/link';
import {useLexicalComposerContext} from '@lexical/react/LexicalComposerContext';
import {$findMatchingParent, mergeRegister} from '@lexical/utils';
import {
  $getSelection,
  $isRangeSelection,
  COMMAND_PRIORITY_CRITICAL,
  COMMAND_PRIORITY_HIGH,
  COMMAND_PRIORITY_LOW,
  KEY_ESCAPE_COMMAND,
  LexicalEditor,
  SELECTION_CHANGE_COMMAND
} from 'lexical';

import {DEFAULT_LINK_NODE_PROPS} from './lexical-constants';
import {getSelectedNode, sanitizeUrl} from './lexical-utils';

const StyledLinkEditor = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  width: max-content;
  max-width: 300px;
  min-width: 150px;
  padding: 6px 10px;
  background-color: rgba(30, 33, 40, 0.95);
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.3);
  border-radius: 6px;
  z-index: 20;

  .link-input {
    display: flex;
    align-items: center;
    gap: 5px;
    & > a {
      color: rgb(33, 111, 219);
      flex-grow: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      font-size: 12px;
      white-space: nowrap;
    }
  }
  input {
    &:focus {
      outline: none;
    }
    width: 100%;
    font-size: 12px;
    background: rgba(0, 0, 0, 0.3);
    color: #fff;
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 4px 6px;
    border-radius: 4px;
  }
`;

const EditButton = styled.button`
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  font-size: 11px;
  padding: 2px 4px;
  border-radius: 3px;
  &:hover {
    color: #fff;
    background: rgba(255, 255, 255, 0.1);
  }
`;

const FloatingLinkEditor: FC<{
  editor: LexicalEditor;
  isLink: boolean;
  setIsLink: Dispatch<boolean>;
}> = ({editor, isLink, setIsLink}) => {
    throw new Error("STUB");
};

export default function FloatingLinkEditorPlugin(): JSX.Element | null {
    throw new Error("STUB");
}
