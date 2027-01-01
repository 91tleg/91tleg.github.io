import {
  siC,
  siCmake,
  siCplusplus,
  siEspressif,
  siPython,
  siRust,
  siStmicroelectronics,
} from 'simple-icons';
import freertos from '../assets/freertos.png';
import zephyr from '../assets/zephyr.svg';
import gtest from '../assets/gtest.png';
import unity from '../assets/unity.png';

export interface Tech {
  name: string;
  color: string;
  /** Fill the square logo slot and cut the rest off. Value is the CSS object-position. */
  cutOff?: string;
  /** Raster logo from src/assets. */
  icon?: ImageMetadata;
  /** SVG path data (24x24 viewBox) from simple-icons. */
  svgPath?: string;
}

export interface TechGroup {
  title: string;
  items: Tech[];
}

export const techGroups: TechGroup[] = [
  {
    title: 'Embedded',
    items: [
      { name: 'Zephyr', icon: zephyr, color: '#5b2a86', cutOff: '100% 50%' },
      { name: 'FreeRTOS', icon: freertos, color: '#a8101c' },
      { name: 'ESP-IDF', svgPath: siEspressif.path, color: '#8a1a1a' },
      { name: 'STM32Cube', svgPath: siStmicroelectronics.path, color: '#0a4d8c' },
    ],
  },
  {
    title: 'Languages',
    items: [
      { name: 'C', svgPath: siC.path, color: '#0b5ea8' },
      { name: 'C++', svgPath: siCplusplus.path, color: '#7a1fa2' },
      { name: 'Rust', svgPath: siRust.path, color: '#a5430f' },
      { name: 'Python', svgPath: siPython.path, color: '#1b6b2f' },
    ],
  },
  {
    title: 'Build & test',
    items: [
      { name: 'CMake', svgPath: siCmake.path, color: '#1f6f3f' },
      { name: 'GTest', icon: gtest, color: '#b36a00' },
      { name: 'Unity', icon: unity, color: '#444' },
    ],
  },
];
