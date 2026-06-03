// pm2 ecosystem file — process manager + cluster mode.
//
// Why pm2 in 2026? In Docker, you usually don't need it (the orchestrator
// restarts on crash). On bare-metal / single-VPS deployments, pm2 still earns
// its keep: cluster mode forks one worker per CPU, log rotation is built in,
// pm2 startup writes a systemd/launchd unit that survives reboots.
//
// Run:
//   npm i -g pm2
//   pm2 start pm2.config.cjs
//   pm2 save
//   pm2 startup    # follow the printed instructions

module.exports = {
  apps: [
    {
      name: 'api',
      script: 'dist/index.js',
      instances: 'max',       // one worker per CPU core
      exec_mode: 'cluster',   // share port across workers
      env: {
        NODE_ENV: 'production',
        PORT: '3000',
      },
      max_memory_restart: '512M',
      // Use pino's JSON logs as-is; pm2 won't reformat
      out_file: '/var/log/api/out.log',
      error_file: '/var/log/api/err.log',
      merge_logs: true,
    },
  ],
};
