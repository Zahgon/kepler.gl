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

const codeExampleGeojson = `
${'```json'}
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": { 
        "vendor":  "A",
        "vol":20
      },
      "geometry": {
        "type": "LineString",
        "coordinates": [
          [-74.20986, 40.81773, 0, 1564184363],
          [-74.20987, 40.81765, 0, 1564184396],
          [-74.20998, 40.81746, 0, 1564184409]
        ]
      }
    }
  ]
}
${'```'}
`;

const exampleTableHeader = ['id', 'latitude', 'longitude', 'timestamp'];
const exampleTabbleRows = [
  ['A', '40.81773', '-74.20986', '1564184363'],
  ['A', '40.81765', '-74.20987', '1564184396'],
  ['A', '40.81746', '-74.20998', '1564184409'],
  ['B', '40.64375', '-74.33242', '1565578213'],
  ['B', '40.64353', '-74.20987', '1565578217'],
  ['B', '40.64222', '-74.33001', '1565578243']
];

const ExampleTable = () => { throw new Error("STUB"); };

const TripInfoModalFactory = columnMode => {
    throw new Error("STUB");
};

export default TripInfoModalFactory;
