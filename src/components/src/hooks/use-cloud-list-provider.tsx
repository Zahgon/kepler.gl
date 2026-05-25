// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {PropsWithChildren, useCallback, useContext, useMemo, useRef, useState} from 'react';
import {CloudProviderContext} from '../context';
import {Provider} from '@kepler.gl/cloud-providers';

type CloudListProviderProps = PropsWithChildren<{
  providers: Provider[];
}>;

export const CloudListProvider: React.FC<CloudListProviderProps> = ({children, providers = []}) => {
    throw new Error("STUB");
};

/**
 * this hook provides access the CloudList provider context
 */
export const useCloudListProvider = () => useContext(CloudProviderContext);
