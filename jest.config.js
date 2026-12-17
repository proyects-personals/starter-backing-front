export default {
  preset: 'jest-preset-angular',
  setupFilesAfterEnv: ['<rootDir>/src/setup-jest.ts'],
  testEnvironment: 'jsdom',

  extensionsToTreatAsEsm: ['.ts'],

  moduleNameMapper: {
    '^src/(.*)$': '<rootDir>/src/$1',
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@domain$': '<rootDir>/src/app/domain/index.ts',
    '^@domain/(.*)$': '<rootDir>/src/app/domain/$1',
    '^@application$': '<rootDir>/src/app/application/index.ts',
    '^@application/(.*)$': '<rootDir>/src/app/application/$1',
    '^@infrastructure$': '<rootDir>/src/app/infrastructure/index.ts',
    '^@infrastructure/(.*)$': '<rootDir>/src/app/infrastructure/$1',
    '^@presentation$': '<rootDir>/src/app/presentation/index.ts',
    '^@presentation/(.*)$': '<rootDir>/src/app/presentation/$1',
    '^@environments$': '<rootDir>/src/environments/index.ts',
    '^@environments/(.*)$': '<rootDir>/src/environments/$1',
  },

  transform: {
    '^.+\\.(ts|mjs|js|html)$': [
      'jest-preset-angular',
      {
        tsconfig: '<rootDir>/tsconfig.spec.json',
        stringifyContentPathRegex: '\\.(html|svg)$',
      },
    ],
  },

  transformIgnorePatterns: [
    'node_modules/(?!.*\\.mjs$|@angular|rxjs|tslib)'
  ],

  moduleFileExtensions: ['ts', 'html', 'js', 'json', 'mjs'],
};