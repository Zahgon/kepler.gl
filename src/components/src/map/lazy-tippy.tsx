// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useState, forwardRef, Ref} from 'react';
import Tippy from '@tippyjs/react/headless';
import type {TippyProps} from '@tippyjs/react';
import {isTest} from '@kepler.gl/utils';

const isTestEnv = isTest();

/**
 * Lazy mounting tippy content
 * https://gist.github.com/atomiks/520f4b0c7b537202a23a3059d4eec908
 */
// eslint-disable-next-line react/display-name
const LazyTippy = forwardRef((props: TippyProps, ref) => {
    throw new Error("STUB");
});

export default LazyTippy;
