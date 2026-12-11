# Agents: domino

- **Ports.** Only 8500 to 8524 (this repo's block): 8500 demo and dev server, 8501 browser tests, 8502 pictures, 8503 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
