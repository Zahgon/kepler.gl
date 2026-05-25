// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {$isLinkNode, TOGGLE_LINK_COMMAND} from '@lexical/link';
import {$getSelectionStyleValueForProperty, $patchStyleText} from '@lexical/selection';
import {mergeRegister} from '@lexical/utils';
import {
  $getSelection,
  $isRangeSelection,
  FORMAT_ELEMENT_COMMAND,
  SELECTION_CHANGE_COMMAND,
  TextFormatType,
  $createRangeSelection,
  $getRoot,
  $setSelection,
  LexicalEditor
} from 'lexical';
import {useCallback, useEffect, useMemo, useState} from 'react';

import {
  DEFAULT_BG_COLOR,
  DEFAULT_FONT_FAMILY,
  DEFAULT_FONT_SIZE,
  DEFAULT_FONT_COLOR,
  DEFAULT_LINK_NODE_PROPS,
  LOW_PRIORITY_COMMAND
} from './lexical-constants';
import {getSelectedNode} from './lexical-utils';

type UseLexicalToolbarProps = {
  isEditingText?: boolean;
  editor: LexicalEditor;
};

export type UseLexicalTextFormatReturn = {
  isBold: boolean;
  isItalic: boolean;
  isUnderline: boolean;
  handleToggleTextFormat: (format: string) => void;
};

export const useLexicalTextFormat = ({
  isEditingText,
  editor
}: UseLexicalToolbarProps): UseLexicalTextFormatReturn => {
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);

  const updateTextFormat = useCallback(() => {
      throw new Error("STUB");
  }, []);

  useEffect(() => {
      throw new Error("STUB");
  }, [editor, updateTextFormat]);

  const handleToggleTextFormat = useCallback(
    (format: string) => {
          throw new Error("STUB");
      },
    [editor]
  );
  return {isBold, isItalic, isUnderline, handleToggleTextFormat};
};

export type UseLexicalTextStyleReturn = {
  fontSize: string;
  fontColor: string;
  bgColor: string;
  fontFamily: string;
  handleChangeStyle: (style: string, value: string) => void;
  handleAlignHorizontal: (alignment: 'left' | 'right' | 'center' | 'justify') => void;
};

export const useLexicalTextStyle = ({
  editor,
  isEditingText,
  defaultSettings
}: {
  editor: LexicalEditor;
  isEditingText: boolean;
  defaultSettings?: Partial<{
    fontSize: string;
    fontColor: string;
    bgColor: string;
    fontFamily: string;
  }>;
}): UseLexicalTextStyleReturn => {
  const defaultValues = useMemo(
    () => { throw new Error("STUB"); },
    [defaultSettings]
  );

  const [fontSize, setFontSize] = useState<string>(defaultValues.fontSize);
  const [fontColor, setFontColor] = useState<string>(defaultValues.fontColor);
  const [bgColor, setBgColor] = useState<string>(defaultValues.bgColor);
  const [fontFamily, setFontFamily] = useState<string>(defaultValues.fontFamily);

  const updateTextStyle = useCallback(() => {
      throw new Error("STUB");
  }, [defaultValues.fontColor, defaultValues.fontFamily, defaultValues.fontSize]);

  useEffect(() => {
      throw new Error("STUB");
  }, [editor, updateTextStyle]);

  const handleChangeStyle = useCallback(
    (style: string, option: string) => {
          throw new Error("STUB");
      },
    [editor]
  );

  const handleAlignHorizontal = useCallback(
    (alignment: 'left' | 'right' | 'center' | 'justify') => {
          throw new Error("STUB");
      },
    [editor]
  );

  return {
    fontSize,
    fontColor,
    bgColor,
    fontFamily,
    handleChangeStyle,
    handleAlignHorizontal
  };
};

export type UseInsertLexicalLinkReturn = {
  isLink: boolean;
  insertLink: () => void;
};

export const useInsertLexicalLink = ({
  isEditingText,
  editor
}: UseLexicalToolbarProps): UseInsertLexicalLinkReturn => {
  const [isLink, setIsLink] = useState(false);

  const updateLink = useCallback(() => {
      throw new Error("STUB");
  }, []);

  useEffect(() => {
      throw new Error("STUB");
  }, [editor, updateLink]);

  const insertLink = useCallback(() => {
      throw new Error("STUB");
  }, [editor, isLink]);

  return {isLink, insertLink};
};
