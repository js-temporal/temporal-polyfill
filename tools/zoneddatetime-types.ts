import { Temporal } from '../index.js';

const date = { year: 2026, month: 1, day: 1 };
const zoned = Temporal.ZonedDateTime.from({ ...date, timeZone: 'UTC' });
Temporal.ZonedDateTime.from(zoned);
Temporal.ZonedDateTime.from('2026-01-01T00:00[UTC]');
Temporal.ZonedDateTime.from({ ...date, timeZone: zoned });
zoned.with({ day: 2 });

// @ts-expect-error An offset alone cannot supply the required time zone.
Temporal.ZonedDateTime.from({ ...date, offset: '+00:00' });
// @ts-expect-error A date alone has no time zone.
Temporal.ZonedDateTime.from(date);
// @ts-expect-error An explicitly undefined time zone is also missing.
Temporal.ZonedDateTime.from({ ...date, timeZone: undefined });
// @ts-expect-error Both operands must identify a time zone.
Temporal.ZonedDateTime.compare(zoned, date);
// @ts-expect-error Equality converts the argument to a zoned date-time.
zoned.equals(date);
// @ts-expect-error Differences also require a zoned date-time.
zoned.until(date);
