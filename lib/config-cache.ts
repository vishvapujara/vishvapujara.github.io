import type { TerminalBirdConfig } from '../types/config';
import defaultConfig from '../theme.config';

let _config: TerminalBirdConfig = defaultConfig;

export function initThemeConfig(config: TerminalBirdConfig): void {
  _config = config;
}

export function getConfig(): TerminalBirdConfig {
  return _config;
}
