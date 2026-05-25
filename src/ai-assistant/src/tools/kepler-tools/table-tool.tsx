// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {useSelector} from 'react-redux';
import React, {useEffect, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';
import {getDuckDB, LocalQueryAdditionalData, convertArrowRowToObject} from '@openassistant/duckdb';

import {State} from '../../components/ai-assistant-manager';
import {addDataToMap} from '@kepler.gl/actions';
import {processFileData} from '@kepler.gl/processors';

// This component will create a new table using the SQL query which will
// 1. add a new column
// 2. delete a column
// 3. rename a column
// 4. change the variable type of a column
export function TableToolComponent({
  sql,
  dbTableName,
  queryDatasetName: newDatasetName
}: LocalQueryAdditionalData) {
    throw new Error("STUB");
}
