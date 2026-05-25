// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {createContext, RefObject, ReactNode, ReactElement} from 'react';
import {Provider} from '@kepler.gl/cloud-providers';

const identity = state => { throw new Error("STUB"); };
// New Context API only supported after 16.3
const KeplerGlContext = createContext({
  selector: identity,
  id: 'map'
});

// TODO: breakdown this file into multiple files
export const FeatureFlagsContext = createContext<object | null>({});

export type FeatureFlags = {[key: string]: string | boolean};

export type FeatureFlagsContextProviderProps = {
  children: ReactNode;
  featureFlags?: FeatureFlags;
};

export type CloudProviderContextType = {
  provider: Provider | null;
  setProvider: (provider: Provider | null) => void;
  cloudProviders: Provider[];
};

export const FeatureFlagsContextProvider = (
  props: FeatureFlagsContextProviderProps
): ReactElement => { throw new Error("STUB"); };

/**
 * This provides keeps track of the ist cloud providers
 * and the current selected one
 */
export const CloudProviderContext = createContext<CloudProviderContextType>({
  provider: null,
  setProvider: () => {
      throw new Error("STUB");
  },
  cloudProviders: []
});

export const RootContext = createContext<RefObject<HTMLDivElement> | null>(null);

export default KeplerGlContext;
