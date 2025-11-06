// rename-to-jsx.js
const fs = require("fs");
const path = require("path");

const rootDir = path.join(__dirname, "src");

function shouldConvert(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  // Nếu file có chứa JSX syntax => đổi
  return /<([A-Za-z]+)/.test(content);
}

function walk(dir) {
  const files = fs.readdirSync(dir);
  files.forEach((file) => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      walk(fullPath);
    } else if (
      fullPath.endsWith(".js") &&
      !fullPath.endsWith(".test.js") &&
      !fullPath.includes("services") &&
      !fullPath.includes("context")
    ) {
      if (shouldConvert(fullPath)) {
        const newPath = fullPath.replace(/\.js$/, ".jsx");
        fs.renameSync(fullPath, newPath);
        console.log("✅ Đã đổi:", newPath);
      }
    }
  });
}

console.log("🔍 Đang quét và đổi đuôi file .js → .jsx...");
walk(rootDir);
console.log("🎉 Hoàn tất!");
