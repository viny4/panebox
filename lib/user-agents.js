'use strict';

/**
 * Returns only presets whose browser and operating-system claims agree. Keep
 * this decision logic here with its tests when adding or changing a preset.
 */
function forPlatform(platform) {
  const presets = {
    '': 'Default (Chrome)',
  };

  if (platform === 'darwin') {
    presets['Mozilla/5.0 (Macintosh; Intel Mac OS X 14.7; rv:133.0) Gecko/20100101 Firefox/133.0'] =
      'Firefox';
    presets['Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15'] =
      'Safari';
  } else if (platform === 'win32') {
    presets['Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0'] =
      'Firefox';
  } else if (platform === 'linux') {
    presets['Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0'] =
      'Firefox';
  }

  return presets;
}

const API = { forPlatform };

if (typeof module === 'object' && module.exports) module.exports = API;
else if (typeof self !== 'undefined') self.USER_AGENT_PRESETS = API;
