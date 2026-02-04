import { describe, it, expect } from 'vitest';
import { greet } from '../src/index';

describe('greet', () => {
  it('should return a greeting message', () => {
    expect(greet('World')).toBe('Hello, World!');
  });

  it('should greet the Theboss', () => {
    expect(greet('Theboss')).toBe('Hello, Theboss!');
  });
});
