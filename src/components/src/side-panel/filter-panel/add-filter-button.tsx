// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import {Datasets} from '@kepler.gl/table';
import AddByDatasetButton from '../add-by-dataset-button';

export type AddFilterButtonProps = {
  datasets: Datasets;
  onAdd: (dataId: string) => void;
};

function AddFilterButtonFactory() {
    throw new Error("STUB");
}

export default AddFilterButtonFactory;
