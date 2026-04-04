/** @type {import('pm2').StartOptions[]} */
module.exports = {
  apps: [
    {
      name: "balok",
      cwd: __dirname,
      script: "build/index.js",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: "4174",
        HOST: "0.0.0.0",
        ORIGIN: "https://balok.akwancakra.my.id",
        ADDRESS_HEADER: "x-forwarded-for",
        PROTOCOL_HEADER: "x-forwarded-proto",
        HOST_HEADER: "x-forwarded-host",
        XFF_DEPTH: "1",
      },
    },
  ],
};
