import React from 'react';
import { SiArm, SiC, SiClaude, SiFigma, SiGit, SiGithub, SiOpencv, SiPython, SiPytorch, SiRaspberrypi, SiTelegram, SiUltralytics } from 'react-icons/si';
import { TbBrandAdobePremiere, TbBrandOpenai, TbBrandVscode } from 'react-icons/tb';

// Each tool's mark in its own brand colour.
const logos = {
  'Raspberry Pi': [SiRaspberrypi, '#c51a4a'], 'Keil µVision': [SiArm, '#0091bd'], Python: [SiPython, '#3776ab'], C: [SiC, '#5c6bc0'],
  'VS Code': [TbBrandVscode, '#0078d4'], Git: [SiGit, '#f05032'], GitHub: [SiGithub, '#181717'], OpenCV: [SiOpencv, 'url(#opencv-rgb)'],
  YOLOv8: [SiUltralytics, '#0b23a9'], 'PyTorch basics': [SiPytorch, '#ee4c2c'], Claude: [SiClaude, '#d97757'], Codex: [TbBrandOpenai, '#0d0d0d'],
  Figma: [SiFigma, '#f24e1e'], 'Premiere Pro': [TbBrandAdobePremiere, '#7a5cf0'], Telegram: [SiTelegram, '#26a5e4'],
};

export default function ToolLogo({ name, size = 16 }) {
  if (!logos[name]) return null;
  const [Logo, color] = logos[name];
  return <Logo aria-hidden="true" size={size} style={{ color }} {...(color.startsWith('url') ? { fill: color } : {})} />;
}

// OpenCV's three rings are red, green and blue; one shared pattern paints them.
export const LogoPaint = () => (
  <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
    <defs><pattern id="opencv-rgb" patternUnits="userSpaceOnUse" width="24" height="24"><path fill="#ff2a2a" d="M0 0h24v11.6H0z" /><path fill="#12a412" d="M0 11.6h12V24H0z" /><path fill="#1c4bff" d="M12 11.6h12V24H12z" /></pattern></defs>
  </svg>
);
