const { spawn } = require("node:child_process")
const fs = require("node:fs")
const path = require("node:path")

const root = path.join(__dirname, "..")
const candidates = [
  path.join(root, ".venv", "Scripts", "python.exe"),
  path.join(root, ".venv", "bin", "python"),
  process.platform === "win32" ? "python" : "python3",
]

const python = candidates.find((candidate) => candidate.includes(path.sep) && fs.existsSync(candidate)) ?? candidates.at(-1)

const child = spawn(
  python,
  ["-m", "uvicorn", "app.main:app", "--host", "127.0.0.1", "--port", "8000", "--reload"],
  {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, PYTHONPATH: root },
  },
)

child.on("exit", (code) => process.exit(code ?? 1))