import { expect, type Page } from '@playwright/test';

export const allRooms = ['Room A', 'Room B', 'Room C', 'Room D', 'Room E'];

/** Exactly these rooms are listed and visible, in this order. */
export async function expectRooms(page: Page, names: string[]) {
  await expect(page.getByTestId('room-card')).toHaveCount(names.length);
  await expect(page.getByTestId('room-card').getByTestId('room-name')).toHaveText(names);
  for (const card of await page.getByTestId('room-card').all()) await expect(card).toBeVisible();
}

/** All rooms are still listed and the address has no filter, after the time a filter that did not wait for the button would need. */
export async function expectNotYetFiltered(page: Page) {
  await page.waitForTimeout(1000);
  await expectRooms(page, allRooms);
  expect(new URL(page.url()).search).toBe('');
}

/** The values of a query parameter in the page's address, sorted. */
export function addressValues(page: Page, name: string): string[] {
  return new URL(page.url()).searchParams.getAll(name).sort();
}

/** The computed value of a color token's CSS variable, as the browser reports colors. */
export async function tokenColor(page: Page, variable: string): Promise<string> {
  return page.evaluate((name) => {
    if (!getComputedStyle(document.documentElement).getPropertyValue(name)) throw new Error(`${name} is not defined`);
    const probe = document.createElement('span');
    probe.style.color = `var(${name})`;
    document.body.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  }, variable);
}
