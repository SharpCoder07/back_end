module.exports = {
    roots: ['<rootDir>/src/test'], // Adjust if necessary
    transform: {
      '^.+\\.tsx?$': 'ts-jest',
    },
    testEnvironment: 'node',
    moduleFileExtensions: ['ts', 'js', 'json', 'node'],
  };
  