import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPexelsSrcSet, withPexelsWidth } from './media';

test('withPexelsWidth updates width param on Pexels URLs', () => {
  const url = 'https://images.pexels.com/photos/13752348/pexels-photo-13752348.jpeg?auto=compress&cs=tinysrgb&w=2400';
  const updated = withPexelsWidth(url, 960);
  assert.ok(updated.includes('w=960'));
  assert.ok(updated.includes('auto=compress'));
});

test('buildPexelsSrcSet emits width descriptors', () => {
  const url = 'https://images.pexels.com/photos/13752348/pexels-photo-13752348.jpeg?auto=compress&cs=tinysrgb&w=2400';
  const srcSet = buildPexelsSrcSet(url, [640, 1280]);
  assert.ok(srcSet.includes('w=640 640w'));
  assert.ok(srcSet.includes('w=1280 1280w'));
});
