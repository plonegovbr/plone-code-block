import { defineMessages } from 'react-intl';
import type { MessageDescriptor } from 'react-intl';
import { CODE_STYLES } from '@plonegovbr/code-block-core';
import type { CodeStyle } from '@plonegovbr/code-block-core';

const messages: Record<CodeStyle, MessageDescriptor> = defineMessages({
  dark: {
    id: 'Dark',
    defaultMessage: 'Dark',
  },
  light: {
    id: 'Light',
    defaultMessage: 'Light',
  },
});

const STYLES: [string, MessageDescriptor][] = CODE_STYLES.map((style) => [
  style,
  messages[style],
]);

export default STYLES;
