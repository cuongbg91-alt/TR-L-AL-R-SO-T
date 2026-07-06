const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

code = code.replace(
`  const modelsToTry = [
    "gemini-2.5-flash",
    "gemini-2.5-pro",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite-preview-02-05",
    "gemini-1.5-flash",
    "gemini-1.5-pro",
    "gemini-3.1-pro-preview",
  ];`,
`  const modelsToTry = [
    "gemini-2.5-flash",
  ];`
);

// Do it for both occurrences
code = code.replace(
`  const modelsToTry = [
    "gemini-2.5-flash",
    "gemini-2.5-pro",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite-preview-02-05",
    "gemini-1.5-flash",
    "gemini-1.5-pro",
    "gemini-3.1-pro-preview",
  ];`,
`  const modelsToTry = [
    "gemini-2.5-flash",
  ];`
);

fs.writeFileSync('server.ts', code);
