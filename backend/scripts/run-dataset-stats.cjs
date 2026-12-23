const { spawnSync } = require("node:child_process")
const fs = require("node:fs")
const path = require("node:path")

const root = path.join(__dirname, "..")
const candidates = [
  path.join(root, ".venv", "Scripts", "python.exe"),
  path.join(root, ".venv", "bin", "python"),
  process.platform === "win32" ? "python" : "python3",
]

const python = candidates.find((candidate) => candidate.includes(path.sep) && fs.existsSync(candidate)) ?? candidates.at(-1)

const result = spawnSync(python, [path.join(__dirname, "build_dataset_analysis.py")], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, PYTHONPATH: root },
})

process.exit(result.status ?? 1)