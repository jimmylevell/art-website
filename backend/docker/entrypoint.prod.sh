#!/bin/sh
set -e

# Strapi reads its secrets from environment variables, swarm provides them as files
for name in APP_KEYS API_TOKEN_SALT ADMIN_JWT_SECRET TRANSFER_TOKEN_SALT JWT_SECRET ENCRYPTION_KEY; do
  if [ -f "/run/secrets/$name" ]; then
    export "$name=$(cat "/run/secrets/$name")"
  fi
done

exec node_modules/.bin/strapi start
