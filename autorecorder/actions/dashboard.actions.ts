/**
 * JSON Render / Hashbrown (Agno + React): the answer is rendered by the page's assistantMessage slot (no assistant
 * bubble, no A2UI surface), so the standard reply check sees nothing. Wait for the dashboard parts the route
 * renders (data-testid metric-card / bar-chart / pie-chart / deal-card). Same take as deepagents/react.
 */
import { type PageActionHandler } from '../core/types';
import { checkpoint } from '../core/timeline';
import { sleep } from '../core/overlays/cursor';
import { glideClick } from '../core/glide-click';

const DASHBOARD_SEL = '[data-testid="metric-card"], [data-testid="bar-chart"], [data-testid="pie-chart"], [data-testid="deal-card"]';
export const dashboardTake: PageActionHandler = async (page, config, _root, ctx) => {
  const input = page.locator('textarea:visible, [contenteditable="true"]:visible').first();
  await input.waitFor({ state: 'visible', timeout: 60000 });
  await sleep(2000);
  await glideClick(page, input);
  await sleep(300);
  await page.keyboard.type(config.prompt, { delay: 45 });
  await sleep(400);
  if (!(await input.inputValue().catch(() => config.prompt)).trim()) await input.fill(config.prompt);
  await page.keyboard.press('Enter');
  const shown = await page.locator(DASHBOARD_SEL).first().waitFor({ state: 'visible', timeout: 180000 }).then(() => true).catch(() => false);
  if (shown) await sleep(6000); // let the rest of the dashboard stream in
  const parts = await page.locator(DASHBOARD_SEL).count().catch(() => 0);
  void checkpoint('dashboard', 'dashboard components rendered from the agent JSON', async () => (parts ? `${parts} component(s)` : null));
  if (!parts) ctx.fail('No dashboard component rendered from the agent reply (the JSON never became UI).');
  await sleep(2000);
};
