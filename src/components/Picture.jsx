import React from 'react';
import { media, src, srcSet } from '../data/media';

export default function Picture({ id, alt, sizes = '100vw', eager = false, ...rest }) {
  const m = media[id];
  return (
    <img
      src={src(id)}
      srcSet={srcSet(id)}
      sizes={sizes}
      width={m.w}
      height={m.h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager ? { fetchpriority: 'high' } : {})}
      {...rest}
    />
  );
}

export const ratio = (id) => media[id].w / media[id].h;
