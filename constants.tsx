
import React from 'react';
import { ZodiacSign, ZodiacInfo } from './types';

export const ZODIAC_DATA: ZodiacInfo[] = [
  { sign: ZodiacSign.ARIES, dateRange: 'Mar 21 - Apr 19', element: 'Fire', rulingPlanet: 'Mars', icon: '♈' },
  { sign: ZodiacSign.TAURUS, dateRange: 'Apr 20 - May 20', element: 'Earth', rulingPlanet: 'Venus', icon: '♉' },
  { sign: ZodiacSign.GEMINI, dateRange: 'May 21 - Jun 20', element: 'Air', rulingPlanet: 'Mercury', icon: '♊' },
  { sign: ZodiacSign.CANCER, dateRange: 'Jun 21 - Jul 22', element: 'Water', rulingPlanet: 'Moon', icon: '♋' },
  { sign: ZodiacSign.LEO, dateRange: 'Jul 23 - Aug 22', element: 'Fire', rulingPlanet: 'Sun', icon: '♌' },
  { sign: ZodiacSign.VIRGO, dateRange: 'Aug 23 - Sep 22', element: 'Earth', rulingPlanet: 'Mercury', icon: '♍' },
  { sign: ZodiacSign.LIBRA, dateRange: 'Sep 23 - Oct 22', element: 'Air', rulingPlanet: 'Venus', icon: '♎' },
  { sign: ZodiacSign.SCORPIO, dateRange: 'Oct 23 - Nov 21', element: 'Water', rulingPlanet: 'Pluto/Mars', icon: '♏' },
  { sign: ZodiacSign.SAGITTARIUS, dateRange: 'Nov 22 - Dec 21', element: 'Fire', rulingPlanet: 'Jupiter', icon: '♐' },
  { sign: ZodiacSign.CAPRICORN, dateRange: 'Dec 22 - Jan 19', element: 'Earth', rulingPlanet: 'Saturn', icon: '♑' },
  { sign: ZodiacSign.AQUARIUS, dateRange: 'Jan 20 - Feb 18', element: 'Air', rulingPlanet: 'Uranus/Saturn', icon: '♒' },
  { sign: ZodiacSign.PISCES, dateRange: 'Feb 19 - Mar 20', element: 'Water', rulingPlanet: 'Neptune/Jupiter', icon: '♓' },
];
