// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {useLexicalComposerContext} from '@lexical/react/LexicalComposerContext';
import {$getSelection, $isRangeSelection} from 'lexical';
import {useEffect} from 'react';

import type {LexicalEditor} from 'lexical';

export default function ClickableLinkPlugin({
  newTab = true
}: {
  newTab?: boolean;
}): JSX.Element | null {
    throw new Error("STUB");
}

function isLinkDomNode(domNode: Node): boolean {
  return domNode.nodeName.toLowerCase() === 'a';
}

function getLinkDomNode(event: MouseEvent, editor: LexicalEditor): HTMLAnchorElement | null {
  return editor.getEditorState().read(() => {
      throw new Error("STUB");
  });
}
