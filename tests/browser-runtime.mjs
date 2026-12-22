import {chromium} from 'playwright-core';
import {existsSync} from 'node:fs';
import {dirname,resolve} from 'node:path';

export function launchChromium() {
  const executable = process.env.CHROMIUM_PATH;
  const env = {...process.env};
  if (executable) {
    env.LD_LIBRARY_PATH = [dirname(executable), env.LD_LIBRARY_PATH].filter(Boolean).join(':');
    const driver = resolve(dirname(executable),'vk_swiftshader_icd.json');
    if (existsSync(driver)) env.VK_ICD_FILENAMES = driver;
  }
  return chromium.launch({executablePath:executable, headless:true, env,
    args:['--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
}
