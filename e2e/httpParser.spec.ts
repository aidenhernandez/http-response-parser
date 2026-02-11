import { test, expect } from '@playwright/test'

const VALID_200_RESPONSE = [
  'HTTP/1.1 200 OK',
  'Content-Type: application/json; charset=utf-8',
  'Content-Length: 27',
  'Date: Mon, 09 Feb 2026 12:00:00 GMT',
  '',
  '{"message": "Hello World!"}',
].join('\r\n')

const RESPONSE_404 = [
  'HTTP/1.1 404 Not Found',
  'Content-Type: text/html',
  'Content-Length: 9',
  '',
  'Not Found',
].join('\r\n')

const RESPONSE_500 = [
  'HTTP/1.1 500 Internal Server Error',
  'Content-Type: text/plain',
  'Content-Length: 6',
  '',
  'Error!',
].join('\r\n')

const MISSING_SEPARATOR_RESPONSE = [
  'HTTP/1.1 200 OK',
  'Content-Type: application/json',
  'Content-Length: 13',
  '{"key":"val"}',
].join('\r\n')

const MISSING_BODY_RESPONSE = [
  'HTTP/1.1 200 OK',
  'Content-Type: application/json',
  'Content-Length: 13',
  '',
].join('\r\n')

test.describe('HTTP Response Parser', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('initial render shows heading, empty textarea, and Parse button', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'HTTP Response Parser' })).toBeVisible()
    await expect(page.getByRole('textbox')).toBeVisible()
    await expect(page.getByRole('textbox')).toHaveValue('')
    await expect(page.getByRole('button', { name: 'Parse' })).toBeVisible()
  })

  test('shows error banner when parsing empty input', async ({ page }) => {
    await page.getByRole('button', { name: 'Parse' }).click()
    // The error text appears in both <p> title and <p> children — use the title (font-semibold)
    await expect(page.locator('p.font-semibold', { hasText: 'Please paste an HTTP response.' })).toBeVisible()
  })

  test('parses a valid 200 JSON response', async ({ page }) => {
    await page.getByRole('textbox').fill(VALID_200_RESPONSE)
    await page.getByRole('button', { name: 'Parse' }).click()

    // Status line — target the styled div, not the textarea
    const statusDiv = page.locator('div.font-mono', { hasText: 'HTTP/1.1 200 OK' })
    await expect(statusDiv).toBeVisible()

    // Headers — names are rendered as "Name:" in span.font-semibold
    await expect(page.locator('span.font-semibold', { hasText: 'Content-Type:' })).toBeVisible()
    await expect(page.locator('span.font-semibold', { hasText: 'Content-Length:' })).toBeVisible()
    await expect(page.locator('span.font-semibold', { hasText: 'Date:' })).toBeVisible()

    // Body
    await expect(page.locator('pre', { hasText: '{"message": "Hello World!"}' })).toBeVisible()
  })

  test('renders correct color styling for 4xx and 5xx status codes', async ({ page }) => {
    // 404 — amber
    await page.getByRole('textbox').fill(RESPONSE_404)
    await page.getByRole('button', { name: 'Parse' }).click()

    const statusLine404 = page.locator('div.font-mono', { hasText: 'HTTP/1.1 404 Not Found' })
    await expect(statusLine404).toBeVisible()
    await expect(statusLine404).toHaveClass(/bg-amber-100/)

    // 500 — red
    await page.getByRole('textbox').fill(RESPONSE_500)
    await page.getByRole('button', { name: 'Parse' }).click()

    const statusLine500 = page.locator('div.font-mono', { hasText: 'HTTP/1.1 500 Internal Server Error' })
    await expect(statusLine500).toBeVisible()
    await expect(statusLine500).toHaveClass(/bg-red-100/)
  })

  test('shows warning for missing body separator', async ({ page }) => {
    await page.getByRole('textbox').fill(MISSING_SEPARATOR_RESPONSE)
    await page.getByRole('button', { name: 'Parse' }).click()

    await expect(page.locator('p.font-semibold', { hasText: 'Missing blank line separator' })).toBeVisible()
  })

  test('shows warning for missing body', async ({ page }) => {
    await page.getByRole('textbox').fill(MISSING_BODY_RESPONSE)
    await page.getByRole('button', { name: 'Parse' }).click()

    await expect(page.locator('p.font-semibold', { hasText: 'Body data expected but not found' })).toBeVisible()
  })

  test('error banner disappears after successful parse', async ({ page }) => {
    // Trigger error
    await page.getByRole('button', { name: 'Parse' }).click()
    const errorBanner = page.locator('p.font-semibold', { hasText: 'Please paste an HTTP response.' })
    await expect(errorBanner).toBeVisible()

    // Enter valid input and re-parse
    await page.getByRole('textbox').fill(VALID_200_RESPONSE)
    await page.getByRole('button', { name: 'Parse' }).click()

    // Error gone, results visible
    await expect(errorBanner).not.toBeVisible()
    const statusDiv = page.locator('div.font-mono', { hasText: 'HTTP/1.1 200 OK' })
    await expect(statusDiv).toBeVisible()
  })
})
