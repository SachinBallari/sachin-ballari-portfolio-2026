import React from 'react';
import * as set from '../icons';

// A small icon by name, optionally in one of the accent tones.
export default function Icon({ name, size = 20, tone }) {
  const Svg = set[name];
  return <Svg width={size} height={size} aria-hidden="true" className={tone ? `tone-${tone}` : undefined} />;
}
