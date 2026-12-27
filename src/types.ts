/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum AtomType {
  C = 'C',
  H = 'H',
  O = 'O',
}

export interface AtomDef {
  type: AtomType;
  x: number;
  y: number;
  label?: string;
}

export interface BondDef {
  from: number;
  to: number;
  type: 'single' | 'double';
}

export interface MoleculeDef {
  id: string;
  name: string;
  formula: string;
  atoms: AtomDef[];
  bonds: BondDef[];
}

export interface AcidDef extends MoleculeDef {
  rGroup: string;
}

export interface AlcoholDef extends MoleculeDef {
  rGroup: string;
}

export interface EsterDef extends MoleculeDef {
  acidPart: string;
  alcoholPart: string;
}
