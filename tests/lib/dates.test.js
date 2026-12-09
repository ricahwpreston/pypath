import { describe, it, expect } from 'vitest'
import { localDateString, addDays } from '../../src/lib/dates.js'

describe('dates', () => {
  it('uses the local (Manila) calendar date, not UTC', () => {
    // 23:30 UTC on Dec 9 is 07:30 on Dec 10 in Manila.
    expect(localDateString(new Date('2026-12-09T23:30:00Z'))).toBe('2026-12-10')
  })

  it('pads months and days', () => {
    expect(localDateString(new Date(2027, 0, 5, 12))).toBe('2027-01-05')
  })

  it('addDays crosses a year boundary', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
  })

  it('addDays handles longer jumps and leap years', () => {
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29')
    expect(addDays('2026-12-10', 60)).toBe('2027-02-08')
  })
})
