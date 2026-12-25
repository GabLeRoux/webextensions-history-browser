const originalEnv = process.env;

describe('env module', () => {
  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.NODE_ENV;
    jest.resetModules();
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  test('exports defaults when env vars are undefined', () => {
    const env = require('../utils/env');
    expect(env.NODE_ENV).toBe('development');
  });

  test('uses env variables when provided', () => {
    process.env.NODE_ENV = 'production';
    const env = require('../utils/env');
    expect(env.NODE_ENV).toBe('production');
  });
});
