const fs = require("node:fs");

const excuse: string =
  "That 2024 TODO is a memorial to the version of me who still believed 'temporary' was a unit of time; deleting it felt like paperwork.";

if (excuse.length > 200) throw new Error("too long");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", excuse + "\n");
console.log(excuse);
