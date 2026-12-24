# GitHub Secrets Configuration

**Go to:** GitHub Repo → Settings → Secrets and variables → Actions → **New repository secret**
\*\*

# How to get SSH private key of servers

On top of sidebar of aaPanel, you can see IP address of its servers.

# How to get to know your folder name

This will be a same as domain name (without https://)

# How to add your public key to the server

1. Go to aaPanel → Terminal
2. Run the following commands:

```bash
cd ~/.ssh
echo "your-public-key-content" >> authorized_keys
```

3. Replace `"your-public-key-content"` with the actual public key that pairs with your `SSH_PRIVATE_KEY`

## Shared (All Environments)

| Secret Name       | Value                       |
| ----------------- | --------------------------- |
| `SSH_PRIVATE_KEY` | Your server SSH private key |

## Development (`dev` branch)

| Secret Name         | Value                  |
| ------------------- | ---------------------- |
| `DEV_SSH_HOST`      | Dev server IP          |
| `DEV_SSH_USERNAME`  | SSH login username     |
| `DEV_FOLDER_NAME`   | Dev deploy folder name |
| `DEV_VITE_API_URL`  | Dev backend API URL (written to .env as NEXT_PUBLIC_API_URL)    |

## UAT (`uat` branch)

| Secret Name         | Value                  |
| ------------------- | ---------------------- |
| `UAT_SSH_HOST`      | UAT server IP          |
| `UAT_SSH_USERNAME`  | SSH login username     |
| `UAT_FOLDER_NAME`   | UAT deploy folder name |
| `UAT_VITE_API_URL`  | UAT backend API URL (written to .env as NEXT_PUBLIC_API_URL)    |

## Production (`main` branch)

| Secret Name          | Value                            |
| -------------------- | -------------------------------- |
| `PROD_SSH_HOST`      | Production server IP or hostname |
| `PROD_SSH_USERNAME`  | Production SSH login username    |
| `PROD_FOLDER_NAME`   | Production deploy folder name    |
| `PROD_VITE_API_URL`  | Production backend API URL (written to .env as NEXT_PUBLIC_API_URL)       |
