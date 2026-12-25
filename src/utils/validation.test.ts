import test from 'node:test';
import assert from 'node:assert/strict';
import { validateLeadForm } from './validation';

test('validateLeadForm flags empty required fields', () => {
  const errors = validateLeadForm(
    { name: '', email: 'bad', phone: '123', message: 'hi' },
    { requireMessage: true, requireLocation: true },
  );
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.message);
  assert.ok(errors.propertyLocation);
});

test('validateLeadForm passes valid input', () => {
  const errors = validateLeadForm(
    {
      name: 'Rohan Sharma',
      email: 'rohan@example.com',
      phone: '+91 98200 12345',
      propertyLocation: 'Indiranagar',
      message: 'Looking for a quiet 3 BHK apartment.',
    },
    { requireMessage: true, requireLocation: true },
  );
  assert.deepEqual(errors, {});
});
