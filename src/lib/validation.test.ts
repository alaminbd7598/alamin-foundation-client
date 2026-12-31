import assert from 'node:assert/strict';
import test from 'node:test';
import type { EventInput } from '../types/event';
import { validateEventInput, validatePassword, validateRegistration } from './validation';

const now = new Date('2026-12-31T00:00:00Z');
const event: EventInput = {
  title: 'Winter Clothes Distribution',
  description: 'Distributing warm clothes and blankets to families in Mirpur 10.',
  eventType: 'Winter Relief',
  thumbnailUrl: '/images/winter-drive.jpg',
  location: 'Mirpur 10, Dhaka',
  eventDate: '2027-01-15T03:00:00Z',
};

test('password needs uppercase, lowercase and 6 characters', () => {
  assert.ok(validatePassword('Abc1').message);
  assert.ok(validatePassword('alllowercase').message);
  assert.ok(validatePassword('ALLUPPERCASE').message);
  assert.equal(validatePassword('ValidPass').message, undefined);
});

test('registration reports each wrong field', () => {
  const errors = validateRegistration({ name: 'A', email: 'nope', photoURL: 'x', password: 'abc' });
  assert.deepEqual(Object.keys(errors), ['name', 'email', 'photoURL', 'password']);
});

test('event accepts a future date and both kinds of image address', () => {
  assert.deepEqual(validateEventInput(event, now), {});
  assert.deepEqual(
    validateEventInput({ ...event, thumbnailUrl: 'https://example.com/a.jpg' }, now),
    {}
  );
});

test('event rejects a past, empty or broken date', () => {
  for (const eventDate of ['2026-12-30T03:00:00Z', '', 'soon']) {
    assert.ok(validateEventInput({ ...event, eventDate }, now).eventDate);
  }
});
