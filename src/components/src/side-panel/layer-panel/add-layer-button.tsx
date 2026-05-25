// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import AddByDatasetButton from '../add-by-dataset-button';
import {Datasets} from '@kepler.gl/table';

export type AddLayerButtonProps = {
  datasets: Datasets;
  onAdd: (dataId: string) => void;
};

function AddLayerButtonFactory() {
    throw new Error("STUB");
}
export default AddLayerButtonFactory;
