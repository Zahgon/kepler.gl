// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled from 'styled-components';
import {FIELD_TYPE_DISPLAY, FIELD_COLORS} from '@kepler.gl/constants';

export type FieldTokenProps = {
  type: string;
};
const FieldTag = styled.div`
  background-color: rgba(${props => { throw new Error("STUB"); }}, 0.2);
  border-radius: 2px;
  border: 1px solid rgb(${props => { throw new Error("STUB"); }});
  color: rgb(${props => { throw new Error("STUB"); }});
  display: inline-block;
  font-size: 10px;
  font-weight: 400;
  padding: 0 5px;
  text-align: center;
  width: ${props => { throw new Error("STUB"); }}px;
  line-height: ${props => { throw new Error("STUB"); }}px;
`;

function FieldTokenFactory(
  fieldTypeDisplay: ReturnType<typeof getFieldTypes>,
  fieldColors: ReturnType<typeof getFieldColors>
): React.FC<FieldTokenProps> {
    throw new Error("STUB");
}

function getFieldTypes() {
    throw new Error("STUB");
}

function getFieldColors() {
    throw new Error("STUB");
}
FieldTokenFactory.deps = [getFieldTypes, getFieldColors];
export default FieldTokenFactory;
