// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useState, useEffect} from 'react';
import CloudHeaderFactory from './cloud-components/cloud-header';
import {CloudMaps} from './cloud-components/cloud-maps';
import {useCloudListProvider} from '../hooks/use-cloud-list-provider';
import {ProviderSelect} from './cloud-components/provider-select';
import {FlexColContainer} from '../common/flex-container';
import {Provider, MapListItem} from '@kepler.gl/cloud-providers';

LoadStorageMapFactory.deps = [CloudHeaderFactory];

function LoadStorageMapFactory(CloudHeader: ReturnType<typeof CloudHeaderFactory>) {
    throw new Error("STUB");
}

export default LoadStorageMapFactory;
