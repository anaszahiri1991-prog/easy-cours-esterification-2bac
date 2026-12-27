/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AcidDef, AlcoholDef, MoleculeDef, AtomType, BondDef, AtomDef } from './types';

export function createEster(acid: AcidDef, alcohol: AlcoholDef): MoleculeDef {
  const atoms: AtomDef[] = [];
  const bonds: BondDef[] = [];

  // Acid part (R-CO)
  // We take atoms until the hydroxyl O (which is at index 3 in our model)
  // Index 0: R-part, 1: Carbonyl C, 2: Carbonyl O
  for (let i = 0; i <= 2; i++) {
    atoms.push({ ...acid.atoms[i] });
  }

  // If acid has more atoms (like Ethanoic), add them too, except hydroxyl group
  if (acid.id === 'ethanoic') {
    for (let i = 5; i < acid.atoms.length; i++) {
      atoms.push({ ...acid.atoms[i] });
    }
  }

  // Now we need to map the bonds for the acid part
  const acidMap: Record<number, number> = {};
  atoms.forEach((_, i) => {
    // This is a bit simplified for 2 acids
    // We'll just hardcode the logic for now to ensure visual correctness
  });

  // Let's rebuild the ester specifically for our known molecules for better stability
  if (acid.id === 'methanoic') {
    const alcoholSuffix = alcohol.id === 'methanol' ? 'de méthyle' : 'd\'éthyle';
    const rAlcohol = alcohol.id === 'methanol' 
      ? [
          { type: AtomType.C, x: 20, y: 0 },
          { type: AtomType.H, x: 20, y: -20 },
          { type: AtomType.H, x: 40, y: 0 },
          { type: AtomType.H, x: 20, y: 20 },
        ]
      : [
          { type: AtomType.C, x: 20, y: 0 },
          { type: AtomType.C, x: 40, y: 0 },
          { type: AtomType.H, x: 20, y: -20 },
          { type: AtomType.H, x: 20, y: 20 },
          { type: AtomType.H, x: 40, y: -20 },
          { type: AtomType.H, x: 60, y: 0 },
          { type: AtomType.H, x: 40, y: 20 },
        ];
    const rAlcoholBonds = alcohol.id === 'methanol'
      ? [
          { from: 3, to: 4, type: 'single' as const },
          { from: 4, to: 5, type: 'single' as const },
          { from: 4, to: 6, type: 'single' as const },
          { from: 4, to: 7, type: 'single' as const },
        ]
      : [
          { from: 3, to: 4, type: 'single' as const },
          { from: 4, to: 5, type: 'single' as const },
          { from: 4, to: 6, type: 'single' as const },
          { from: 4, to: 7, type: 'single' as const },
          { from: 5, to: 8, type: 'single' as const },
          { from: 5, to: 9, type: 'single' as const },
          { from: 5, to: 10, type: 'single' as const },
        ];

    return {
      id: `${acid.id}-${alcohol.id}`,
      name: `Méthanoate ${alcoholSuffix}`,
      formula: `HCOO${alcohol.rGroup}`,
      atoms: [
        { type: AtomType.H, x: -40, y: 0 },
        { type: AtomType.C, x: -20, y: 0 },
        { type: AtomType.O, x: -20, y: -20 },
        { type: AtomType.O, x: 0, y: 0 },
        ...rAlcohol
      ],
      bonds: [
        { from: 0, to: 1, type: 'single' },
        { from: 1, to: 2, type: 'double' },
        { from: 1, to: 3, type: 'single' },
        ...rAlcoholBonds
      ]
    };
  }

  if (acid.id === 'ethanoic') {
    const alcoholSuffix = alcohol.id === 'methanol' ? 'de méthyle' : 'd\'éthyle';
    const rAlcohol = alcohol.id === 'methanol' 
      ? [
          { type: AtomType.C, x: 20, y: 0 },
          { type: AtomType.H, x: 20, y: -20 },
          { type: AtomType.H, x: 40, y: 0 },
          { type: AtomType.H, x: 20, y: 20 },
        ]
      : [
          { type: AtomType.C, x: 20, y: 0 },
          { type: AtomType.C, x: 40, y: 0 },
          { type: AtomType.H, x: 20, y: -20 },
          { type: AtomType.H, x: 20, y: 20 },
          { type: AtomType.H, x: 40, y: -20 },
          { type: AtomType.H, x: 60, y: 0 },
          { type: AtomType.H, x: 40, y: 20 },
        ];
    const rAlcoholBonds = alcohol.id === 'methanol'
      ? [
          { from: 6, to: 8, type: 'single' as const },
          { from: 8, to: 9, type: 'single' as const },
          { from: 8, to: 10, type: 'single' as const },
          { from: 8, to: 11, type: 'single' as const },
        ]
      : [
          { from: 6, to: 8, type: 'single' as const },
          { from: 8, to: 9, type: 'single' as const },
          { from: 8, to: 10, type: 'single' as const },
          { from: 8, to: 11, type: 'single' as const },
          { from: 9, to: 12, type: 'single' as const },
          { from: 9, to: 13, type: 'single' as const },
          { from: 9, to: 14, type: 'single' as const },
        ];

    return {
      id: `${acid.id}-${alcohol.id}`,
      name: `Éthanoate ${alcoholSuffix}`,
      formula: `CH3COO${alcohol.rGroup}`,
      atoms: [
        { type: AtomType.C, x: -40, y: 0 },   // R group C
        { type: AtomType.C, x: -20, y: 0 },  // Carbonyl C
        { type: AtomType.O, x: -20, y: -20 }, // Carbonyl O
        { type: AtomType.H, x: -40, y: -20 },
        { type: AtomType.H, x: -60, y: 0 },
        { type: AtomType.H, x: -40, y: 20 },
        { type: AtomType.O, x: 0, y: 0 },    // Bridge O
        ...rAlcohol
      ],
      bonds: [
        { from: 0, to: 1, type: 'single' },
        { from: 1, to: 2, type: 'double' },
        { from: 0, to: 3, type: 'single' },
        { from: 0, to: 4, type: 'single' },
        { from: 0, to: 5, type: 'single' },
        { from: 1, to: 6, type: 'single' },
        ...rAlcoholBonds
      ]
    };
  }

  // Fallback / General (Simplified)
  return {
    id: 'ester',
    name: 'Ester',
    formula: 'R-COOR\'',
    atoms: [
      { type: AtomType.C, x: -10, y: 0, label: 'R' },
      { type: AtomType.C, x: 10, y: 0 },
      { type: AtomType.O, x: 10, y: -20 },
      { type: AtomType.O, x: 30, y: 0 },
      { type: AtomType.C, x: 50, y: 0, label: 'R\'' },
    ],
    bonds: [
      { from: 0, to: 1, type: 'single' },
      { from: 1, to: 2, type: 'double' },
      { from: 1, to: 3, type: 'single' },
      { from: 3, to: 4, type: 'single' },
    ]
  };
}

export const WATER: MoleculeDef = {
  id: 'water',
  name: 'Eau',
  formula: 'H2O',
  atoms: [
    { type: AtomType.O, x: 0, y: 0 },
    { type: AtomType.H, x: -15, y: 15 },
    { type: AtomType.H, x: 15, y: 15 },
  ],
  bonds: [
    { from: 0, to: 1, type: 'single' },
    { from: 0, to: 2, type: 'single' },
  ]
};
