// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled from 'styled-components';
import Markdown from 'markdown-to-jsx';
import {useIntl} from 'react-intl';

import {FormattedMessage} from '@kepler.gl/localization';

import Table from '../example-table';

const InfoModal = styled.div`
  font-size: 13px;
  color: ${props => { throw new Error("STUB"); }};

  pre {
    padding: 12px;
    background-color: #f8f8f9;
  }
`;

const StyledTitle = styled.div`
  font-size: 20px;
  letter-spacing: 1.25px;
  margin: 18px 0 14px 0;
  color: ${props => { throw new Error("STUB"); }};
`;

const StyledCode = styled.code`
  color: ${props => { throw new Error("STUB"); }};
`;

const exampleTableHeader = ['id', 'latitude', 'longitude', 'sort by'];
const exampleTabbleRows = [
  ['A', '40.81773', '-74.20986', '0'],
  ['A', '40.81765', '-74.20987', '1'],
  ['A', '40.81746', '-74.20998', '2'],
  ['B', '40.64375', '-74.33242', '0'],
  ['B', '40.64353', '-74.20987', '1'],
  ['B', '40.64222', '-74.33001', '2']
];

const ExampleTable = () => { throw new Error("STUB"); };

const GeojsonInfoModalFactory = columnMode => {
    throw new Error("STUB");
};

export default GeojsonInfoModalFactory;
