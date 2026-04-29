const home = process.env.HOME;


module.exports = {
	apps: [
		{
			name: "smolbrain",
			script: `${home}/projects/smolbrain/smolbrain-backend/dist/server.js`
		},
		{
			name: "h4wkspace-stats-api",
			script: `${home}/scripts/stats/index.js`
		},
		{
			name: "tunnel",
			script: "cloudflared",
			args: "tunnel --protocol httop2 run --token YOUR_TOKEN_HERE"
		}
	]
}
