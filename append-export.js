const fs = require("fs");
const path = require("path");

const filePath = path.resolve(__dirname, "platforms/android/app/src/main/assets/www/js/index_lite.js");
const appendText = `
export const fragmentMapper = window.__DYNAMIC_MODULE__.fragmentMapper;
export const AppLoader = window.__DYNAMIC_MODULE__.AppLoader;
`;

let content = "";
try {
  content = fs.readFileSync(filePath, "utf8");
} catch (err) {
  console.error("❌ File not found:", filePath);
  process.exit(1);
}

// Only append if not already present
if (!content.includes("export const fragmentMapper")) {
  fs.appendFileSync(filePath, appendText);
  console.log("✔ Appended exports to", filePath);
} else {
  console.log("ℹ Exports already present, skipping append");
}
