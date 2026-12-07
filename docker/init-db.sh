#!/bin/sh
set -eu

echo "Restoring bookstore dump..."
set +e
pg_restore --no-owner --no-privileges --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" /dump/backup.dump
status=$?
set -e

if [ "$status" -gt 1 ]; then
  echo "pg_restore failed with exit code $status" >&2
  exit "$status"
fi

books=$(psql --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" -tAc "SELECT count(*) FROM book")
echo "Books restored: $books"
if [ "$books" = "0" ]; then
  echo "Catalog is empty after restore" >&2
  exit 1
fi