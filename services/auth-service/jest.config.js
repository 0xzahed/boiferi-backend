module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/*.test.ts'],
  collectCoverageFrom: ['src/**/*.ts', '!src/**/*.d.ts', '!src/server.ts'],
  coverageDirectory: '<rootDir>/coverage',
  moduleNameMappings: {
    '^@boiferi/shared$': '<rootDir>/../../packages/shared/src/index.ts'
  },
  setupFilesAfterEnv: ['<rootDir>/src/tests/setup.ts']
};
