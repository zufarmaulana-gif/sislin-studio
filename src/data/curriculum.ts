import { CurriculumModule } from './types';
import { CURRICULUM_PART_1 } from './curriculumPart1';
import { CURRICULUM_PART_2 } from './curriculumPart2';

export const CURRICULUM_MODULES: CurriculumModule[] = [
  ...CURRICULUM_PART_1,
  ...CURRICULUM_PART_2,
];

export const CORE_UAS_MODULES = CURRICULUM_MODULES.filter((m) => m.track === 'core-uas');
export const EXTENDED_MODULES = CURRICULUM_MODULES.filter((m) => m.track === 'extended');
