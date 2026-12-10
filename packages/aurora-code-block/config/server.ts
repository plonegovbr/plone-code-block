import { MAIN_REGION } from '@plone/plate/constants';
import type { ConfigType } from '@plone/registry';
import type { Content } from '@plone/types';
import type { Value } from 'platejs';
import {
  migratePlateValue,
  migrateVoltoCodeBlockToPlate,
  migrateVoltoMermaidBlockToPlate,
} from './migrations';

/**
 * Server-side migrations registered with Plone Aurora:
 * 1. Upgrades existing Aurora `ploneBlock` (`codeBlock`/`mermaidBlock`) and
 *    core Plate `code_block` nodes inside `blocks.main.value` to our native
 *    Plate elements.
 * 2. Replaces core's `somersaultBlockMigrationVoltoCodeBlock` and adds a
 *    migration for `mermaidBlock` so Volto content keeps all settings.
 */
export default function install(config: ConfigType) {
  config.registerUtility({
    name: 'contentMigrationCodeAndMermaidBlocks',
    type: 'contentMigration',
    method: ({ content }: { content: Content }) => {
      const main = content.blocks?.[MAIN_REGION] as
        { value?: Value } | undefined;
      if (main && Array.isArray(main.value)) {
        main.value = migratePlateValue(main.value);
      }
    },
  });

  config.registerUtility({
    name: 'somersaultBlockMigrationVoltoCodeBlock',
    type: 'somersaultBlockMigration',
    method: ({ block }: { block: Record<string, unknown> }) =>
      migrateVoltoCodeBlockToPlate(block),
  });

  config.registerUtility({
    name: 'somersaultBlockMigrationVoltoMermaidBlock',
    type: 'somersaultBlockMigration',
    method: ({ block }: { block: Record<string, unknown> }) =>
      migrateVoltoMermaidBlockToPlate(block),
  });

  return config;
}
