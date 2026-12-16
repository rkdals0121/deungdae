const { createSign } = require("node:crypto");

let installationToken;

async function githubAppToken(repo) {
  if (installationToken && Date.parse(installationToken.expires_at) > Date.now() + 60_000) {
    return installationToken.token;
  }

  const { appId, privateKey } = JSON.parse(process.env.GH_APP_CREDENTIALS);
  const now = Math.floor(Date.now() / 1000);
  const encode = value => Buffer.from(JSON.stringify(value)).toString("base64url");
  const unsigned = `${encode({ alg: "RS256", typ: "JWT" })}.${encode({ iat: now - 30, exp: now + 540, iss: String(appId) })}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(privateKey, "base64url");
  const headers = {
    Authorization: `Bearer ${unsigned}.${signature}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  const installation = await fetch(`https://api.github.com/repos/${repo}/installation`, { headers });
  if (!installation.ok) throw new Error(`GitHub App installation: ${installation.status}`);
  const { id } = await installation.json();
  const response = await fetch(`https://api.github.com/app/installations/${id}/access_tokens`, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ repositories: [repo.split("/")[1]], permissions: { contents: "write" } }),
  });
  if (!response.ok) throw new Error(`GitHub App token: ${response.status}`);
  installationToken = await response.json();
  return installationToken.token;
}

module.exports = { githubAppToken };
