module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  transformIgnorePatterns: ['/node_modules/(?!@bho/)'],
  setupFiles: ['<rootDir>/jest.setup.js'],
  // Jest doesn't read the tsconfig.base.json paths
  moduleNameMapper: {
    '^@bho/db-client$': '<rootDir>/../../../libs/db-client/src/index.ts',
    '^@bho/davis-client$': '<rootDir>/../../../libs/davis-client/src/index.ts',
    '^@bho/weather-parsing$':
      '<rootDir>/../../../libs/weather-parsing/src/index.ts',
    '^@bho/lambda-auth$': '<rootDir>/../../../libs/lambda-auth/src/index.ts',
    '^@bho/file-store$': '<rootDir>/../../../libs/file-store/src/index.ts',
  },
};
