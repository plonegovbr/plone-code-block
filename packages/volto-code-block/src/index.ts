import type { ConfigType } from '@plone/registry';
import installBlocks from './config/blocks';
import installSettings, { languages } from './config/settings';

import '@plonegovbr/code-block-core/styles.css';
import './theme/main.less';

function applyConfig(config: ConfigType) {
  installSettings(config);
  installBlocks(config);

  return config;
}

export { languages };
export default applyConfig;
