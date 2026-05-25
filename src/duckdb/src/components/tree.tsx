// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {Collapsible, CollapsibleTrigger, CollapsibleContent} from '@radix-ui/react-collapsible';
import styled from 'styled-components';
import React, {useEffect, useState} from 'react';
import classNames from 'classnames';

import {Icons, FieldToken} from '@kepler.gl/components';

export type TreeNodeData<T> = {
  key: string;
  object: T;
  children?: TreeNodeData<T>[];
  isOpen?: boolean;
};

export type TreeProps<T> = {
  className?: string;
  treeData: TreeNodeData<T>;
  renderNode: TreeNodeProps<T>['renderNode'];
};

// TODO: consider using react-vtree/react-window for virtualization

/**
 * Component that renders a generic tree.
 * @param treeData - The tree data.
 * @param renderNode - A function that renders a tree node.
 */
export function Tree<T>(props: TreeProps<T>): React.ReactElement {
    throw new Error("STUB");
}

export type TreeNodeProps<T> = {
  treeData: TreeNodeData<T>;
  renderNode: (node: TreeNodeData<T>, isOpen: boolean) => JSX.Element | null;
};

const StyledCollapsibleTriggerContent = styled.div`
  display: flex;
  width: 100%;
  cursor: pointer;
  align-items: center;
`;
/**
 * Component that renders a tree node.
 */
function TreeNode<T>(props: TreeNodeProps<T>): JSX.Element | null {
    throw new Error("STUB");
}

const StyledDatasetNode = styled.div`
  font-weight: bold;
`;

export const DatasetNode = ({node}) => {
    throw new Error("STUB");
};

const StyledColumnNode = styled.div`
  display: flex;
  align-items: center;
  padding: 4px 0;
  margin-left: 16px;

  .column-name {
    margin-left: 8px;
  }
`;
export const ColumnNode = ({node}) => {
    throw new Error("STUB");
};
