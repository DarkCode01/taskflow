import "@testing-library/jest-dom";

// jsdom provides localStorage, but reset it between tests for isolation.
afterEach(() => {
  window.localStorage.clear();
});
