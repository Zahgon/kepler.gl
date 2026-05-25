// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {console as Console} from 'global/window';

/*
 * Amendment to default layer vertex shader
 * @param {string} vs
 * @param {string} type
 * @param {string} originalText
 * @param {string} testToReplace
 * @return {string} output shader
 *
 */
export function editShader(vs: string, type: string, originalText: string, testToReplace: string) {
    throw new Error("STUB");
}

export function insertBefore(
  vs: string,
  type: string,
  insertBeforeText: string,
  textToInsert: string
) {
  const at = vs.indexOf(insertBeforeText);
  if (at < 0) {
    Console.error(`Cannot edit ${type} layer shader`);
    return vs;
  }

  return vs.slice(0, at) + textToInsert + vs.slice(at);
}
