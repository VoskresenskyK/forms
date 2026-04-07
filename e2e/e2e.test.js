const path = require('path');
const puppeteer = require('puppeteer');
const { fork } = require('child_process');

jest.setTimeout(30000);

describe('Popover E2E', () => {
  let browser;
  let page;
  let serverProcess;

  beforeAll(async () => {
    const serverPath = path.resolve(__dirname, 'e2e.server.js');

    serverProcess = fork(serverPath, [], {
      env: {
        ...process.env,
        NODE_OPTIONS: '--openssl-legacy-provider',
      },
    });

    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox'],
    });
    page = await browser.newPage();

    await new Promise((resolve) => setTimeout(resolve, 5000));
  });

  afterAll(async () => {
    await browser.close();
    serverProcess.kill();
  });

  test('should show popover on click', async () => {
    await page.goto('http://localhost:9000', { waitUntil: 'networkidle0' });

    const btn = await page.$('.btn-popover');
    await btn.click();

    const popover = await page.waitForSelector('.popover');
    expect(popover).not.toBeNull();
  });
});
