/**
 * Placeholder Projects content, shown when Google Drive is not configured
 * (no .env) or a live fetch fails.
 */
import project2 from '../../assets/images/project-2.png';
import project5 from '../../assets/images/project-5.png';
import card3 from '../../assets/images/card-3.png';
import projectOne from '../../assets/images/project-1.png';
import naya from '../../assets/images/card-2-new.png';
import mauriceStHonore from '../../assets/images/card-2.png';
import berri from '../../assets/images/card-3.png';
import mauriceVictorHugo from '../../assets/images/hero-4k.png';
import cook from '../../assets/images/hero-8k.png';
import sogur from '../../assets/images/hero-bg.png';
import tonnonami from '../../assets/images/hero-high-quality.png';
import stehlenoBg from '../../assets/images/hero-bg.png';

const make = (name, category, image) => ({
  id: name,
  name,
  category,
  cover: image,
  images: [{ id: name, url: image, width: null, height: null }],
  description: '',
});

export const FALLBACK_PROJECTS = [
  make('Naya', 'Residential', naya),
  make('Maurice Cafe St-Honore', 'Interior', mauriceStHonore),
  make('Berri', 'Residential', berri),
  make('Maurice Cafe Victor Hugo', 'Interior', mauriceVictorHugo),
  make('Cook', 'Interior', cook),
  make('Sogur', 'Residential', sogur),
  make('Tonnonami', 'Residential', tonnonami),
  make('Apex Foundation', 'Residential', project5),
  make('Meridian Structure', 'Industrial', project2),
  make('Steel Framing', 'Industrial', projectOne),
  make('Nova Logistics', 'Industrial', card3),
  make('Stehleno Signature', 'Industrial', stehlenoBg),
];

export const FALLBACK_CATEGORIES = ['All', 'Interior', 'Residential', 'Industrial'];

export const FALLBACK_HERO_IMAGES = [
  naya, mauriceStHonore, berri, mauriceVictorHugo, cook, sogur,
];

export const FALLBACK_CTA_IMAGE = naya;
