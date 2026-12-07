#!/bin/sh
set -eu

shutdown() {
  nginx -s quit 2>/dev/null || true
  if [ -n "${JAVA_PID:-}" ]; then
    kill "$JAVA_PID" 2>/dev/null || true
  fi
  if [ -n "${PG_PID:-}" ]; then
    kill "$PG_PID" 2>/dev/null || true
  fi
  exit 0
}
trap shutdown TERM INT

docker-entrypoint.sh postgres &
PG_PID=$!

ready=0
while [ "$ready" -lt 3 ]; do
  count=$(psql -U admin -d bookstore -tAc "select count(*) from book" 2>/dev/null || true)
  if [ -n "$count" ] && [ "$count" != "0" ]; then
    ready=$((ready + 1))
  else
    ready=0
  fi
  sleep 1
done

java -jar /app/app.jar &
JAVA_PID=$!

nginx -g "daemon off;" &
wait $!