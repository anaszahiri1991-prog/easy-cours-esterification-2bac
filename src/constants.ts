/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AtomType, AcidDef, AlcoholDef } from './types';

export const ACIDS: AcidDef[] = [
  {
    id: 'methanoic',
    name: 'Acide Méthanoïque',
    formula: 'HCOOH',
    rGroup: 'H',
    atoms: [
      { type: AtomType.H, x: -20, y: 0 },   // H from R
      { type: AtomType.C, x: 0, y: 0 },    // Carbonyl C
      { type: AtomType.O, x: 0, y: -20 },  // Carbonyl O
      { type: AtomType.O, x: 20, y: 0 },   // Hydroxyl O
      { type: AtomType.H, x: 40, y: 0 },   // Hydroxyl H
    ],
    bonds: [
      { from: 0, to: 1, type: 'single' },
      { from: 1, to: 2, type: 'double' },
      { from: 1, to: 3, type: 'single' },
      { from: 3, to: 4, type: 'single' },
    ],
  },
  {
    id: 'ethanoic',
    name: 'Acide Éthanoïque',
    formula: 'CH3COOH',
    rGroup: 'CH3',
    atoms: [
      { type: AtomType.C, x: -20, y: 0 },  // C from R
      { type: AtomType.C, x: 0, y: 0 },    // Carbonyl C
      { type: AtomType.O, x: 0, y: -20 },  // Carbonyl O
      { type: AtomType.O, x: 20, y: 0 },   // Hydroxyl O
      { type: AtomType.H, x: 40, y: 0 },   // Hydroxyl H
      // H's on R group
      { type: AtomType.H, x: -20, y: -20 },
      { type: AtomType.H, x: -40, y: 0 },
      { type: AtomType.H, x: -20, y: 20 },
    ],
    bonds: [
      { from: 0, to: 1, type: 'single' },
      { from: 1, to: 2, type: 'double' },
      { from: 1, to: 3, type: 'single' },
      { from: 3, to: 4, type: 'single' },
      { from: 0, to: 5, type: 'single' },
      { from: 0, to: 6, type: 'single' },
      { from: 0, to: 7, type: 'single' },
    ],
  },
];

export const ALCOHOLS: AlcoholDef[] = [
  {
    id: 'methanol',
    name: 'Méthanol',
    formula: 'CH3OH',
    rGroup: 'CH3',
    atoms: [
      { type: AtomType.C, x: 0, y: 0 },
      { type: AtomType.O, x: 20, y: 0 },
      { type: AtomType.H, x: 40, y: 0 },
      { type: AtomType.H, x: 0, y: -20 },
      { type: AtomType.H, x: -20, y: 0 },
      { type: AtomType.H, x: 0, y: 20 },
    ],
    bonds: [
      { from: 0, to: 1, type: 'single' },
      { from: 1, to: 2, type: 'single' },
      { from: 0, to: 3, type: 'single' },
      { from: 0, to: 4, type: 'single' },
      { from: 0, to: 5, type: 'single' },
    ],
  },
  {
    id: 'ethanol',
    name: 'Éthanol',
    formula: 'C2H5OH',
    rGroup: 'C2H5',
    atoms: [
      { type: AtomType.C, x: -20, y: 0 },
      { type: AtomType.C, x: 0, y: 0 },
      { type: AtomType.O, x: 20, y: 0 },
      { type: AtomType.H, x: 40, y: 0 },
      { type: AtomType.H, x: -20, y: -20 },
      { type: AtomType.H, x: -40, y: 0 },
      { type: AtomType.H, x: -20, y: 20 },
      { type: AtomType.H, x: 0, y: -20 },
      { type: AtomType.H, x: 0, y: 20 },
    ],
    bonds: [
      { from: 0, to: 1, type: 'single' },
      { from: 1, to: 2, type: 'single' },
      { from: 2, to: 3, type: 'single' },
      { from: 0, to: 4, type: 'single' },
      { from: 0, to: 5, type: 'single' },
      { from: 0, to: 6, type: 'single' },
      { from: 1, to: 7, type: 'single' },
      { from: 1, to: 8, type: 'single' },
    ],
  },
];
