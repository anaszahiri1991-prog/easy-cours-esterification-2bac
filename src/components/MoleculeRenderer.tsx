/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MoleculeDef, AtomType } from '../types';

interface MoleculeRendererProps {
  molecule: MoleculeDef;
  scale?: number;
  highlightAtoms?: number[];
  className?: string;
}

const ATOM_COLORS: Record<AtomType, string> = {
  [AtomType.C]: '#333333',
  [AtomType.H]: '#FFFFFF',
  [AtomType.O]: '#FF4444',
};

const ATOM_SIZES: Record<AtomType, number> = {
  [AtomType.C]: 8,
  [AtomType.H]: 5,
  [AtomType.O]: 7,
};

const ATOM_TEXT_COLORS: Record<AtomType, string> = {
  [AtomType.C]: '#FFFFFF',
  [AtomType.H]: '#000000',
  [AtomType.O]: '#FFFFFF',
};

export function MoleculeRenderer({ molecule, scale = 2, highlightAtoms = [], className = '' }: MoleculeRendererProps) {
  return (
    <div className={`relative ${className}`} style={{ width: 120, height: 120 }}>
      <svg
        viewBox="-60 -60 120 120"
        className="w-full h-full overflow-visible"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Bonds */}
        {molecule.bonds.map((bond, i) => {
          const from = molecule.atoms[bond.from];
          const to = molecule.atoms[bond.to];
          if (!from || !to) return null;

          if (bond.type === 'double') {
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const len = Math.sqrt(dx * dx + dy * dy);
            const nx = -dy / len * 2;
            const ny = dx / len * 2;

            return (
              <g key={`bond-${i}`}>
                <line
                  x1={from.x * scale + nx}
                  y1={from.y * scale + ny}
                  x2={to.x * scale + nx}
                  y2={to.y * scale + ny}
                  stroke="#555"
                  strokeWidth="2"
                />
                <line
                  x1={from.x * scale - nx}
                  y1={from.y * scale - ny}
                  x2={to.x * scale - nx}
                  y2={to.y * scale - ny}
                  stroke="#555"
                  strokeWidth="2"
                />
              </g>
            );
          }

          return (
            <line
              key={`bond-${i}`}
              x1={from.x * scale}
              y1={from.y * scale}
              x2={to.x * scale}
              y2={to.y * scale}
              stroke="#555"
              strokeWidth="2"
            />
          );
        })}

        {/* Atoms */}
        {molecule.atoms.map((atom, i) => (
          <motion.g
            key={`atom-${i}`}
            initial={false}
            animate={{ x: atom.x * scale, y: atom.y * scale }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          >
            <circle
              r={ATOM_SIZES[atom.type] * (scale / 1.5)}
              fill={ATOM_COLORS[atom.type]}
              stroke={highlightAtoms.includes(i) ? '#FFD700' : '#444'}
              strokeWidth={highlightAtoms.includes(i) ? '2' : '1'}
            />
            <text
              y={ATOM_SIZES[atom.type] * 0.4}
              textAnchor="middle"
              fontSize={ATOM_SIZES[atom.type] * 1.2}
              fontWeight="bold"
              fill={ATOM_TEXT_COLORS[atom.type]}
              className="pointer-events-none"
            >
              {atom.type}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
