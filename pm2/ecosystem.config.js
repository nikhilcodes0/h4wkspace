require('dotenv').config({ path: `${process.env.HOME}/h4wkspace/.env` })
const home = process.env.HOME;


module.exports = {
	apps: [
		{
			name: "smolbrain",
			script: `${home}/projects/smolbrain/smolbrain-backend/dist/server.js`,
			cwd: `${home}/projects/smolbrain/smolbrain-backend`		},
		{
			name: "h4wkspace-stats-api",
			script: `${home}/scripts/monitor.js`
		},
		{
  			name: "tunnel",
  			script: "/data/data/com.termux/files/usr/bin/cloudflared",
  			args: `tunnel --protocol http2 run --token ${process.env.CLOUDFLARE_TUNNEL_TOKEN}`,
 			interpreter: "none"
		},
	]
}
