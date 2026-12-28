# Deployment

Every push to `main` builds both images, publishes them to GHCR and deploys the stack `art-website` to the Docker Swarm on `levell.ch`. See [deploy.yml](../.github/workflows/deploy.yml) and [docker-compose.prod.yml](../docker-compose.prod.yml).

| Service | URL | Port |
| --- | --- | --- |
| Gallery (nginx) | https://art.app.levell.ch | 8080 |
| Strapi API | https://api.art.app.levell.ch | 1337 |
| Strapi admin | https://api.art.app.levell.ch/admin | 1337 |

## Set it up once

### 1. Swarm secrets

Run this in a shell on the swarm manager. Keep a copy of the values somewhere safe: Docker cannot show them again, and data encrypted with `ENCRYPTION_KEY` is lost without it.

```bash
printf '%s,%s' "$(openssl rand -hex 32)" "$(openssl rand -hex 32)" | docker secret create ART_WEBSITE_APP_KEYS -
for name in API_TOKEN_SALT ADMIN_JWT_SECRET TRANSFER_TOKEN_SALT JWT_SECRET ENCRYPTION_KEY; do
  printf '%s' "$(openssl rand -hex 32)" | docker secret create "ART_WEBSITE_$name" -
done
```

### 2. GitHub environment

Create the environment `production` under **Settings → Environments**. Add yourself as required reviewer if you want to approve every deployment. Add the secrets `DOCKER_SSH_PRIVATE_KEY` and `DOCKER_SSH_PUBLIC_KEY` to it; they are the key pair that can log in as `worker@levell.ch`.

### 3. Strapi

After the first deployment, do this right away, because the first visitor of the admin page can create the admin account:

1. Open https://api.art.app.levell.ch/admin and create the admin account.
2. Under **Settings → Users & Permissions → Roles → Public**, allow `find` and `findOne` for **Category** and **Art-piece**.
3. Under **Content Manager → Site Settings**, upload the title image and the portrait, and enter the contact details. Without a title image, the home page shows a drawn eye.
4. Add the themes of the paintings as categories, then the art pieces, and publish them. The themes appear in the menu below **Gallery**.

The texts of the home, biography and vision pages are in `frontend/src/content.ts`.

## Data

The SQLite database is in the volume `art-website_database`, uploaded images are in `art-website_uploads`. Both survive deployments, but nothing backs them up yet.

- Do not scale the backend: SQLite supports only one instance.
- The volumes are local to one node. If the swarm gets a second manager, change the placement constraint to `node.hostname == <name>`.

## Roll back

Revert the pull request on GitHub; the merge deploys the previous state. Database changes are not reverted.
