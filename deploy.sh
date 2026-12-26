#!/bin/sh
# Usage: sh deploy.sh IMAGE
# Runs IMAGE, waits for its health check, and restores the old image if it fails.
set -eu

NEW_IMAGE="$1"
NAME=jenkins-demo

start() {
    docker rm -f "$NAME" >/dev/null 2>&1 || true
    docker run -d --name "$NAME" --restart unless-stopped -p 127.0.0.1:3000:3000 "$1"
}

healthy() {
    for _ in $(seq 1 20); do
        status=$(docker inspect -f '{{.State.Health.Status}}' "$NAME")
        [ "$status" = "healthy" ] && return 0
        sleep 3
    done
    return 1
}

previous=$(docker inspect -f '{{.Image}}' "$NAME" 2>/dev/null || true)

if start "$NEW_IMAGE" && healthy; then
    echo "Deployed $NEW_IMAGE"
    exit 0
fi

echo "Deploy of $NEW_IMAGE failed"
docker logs "$NAME" || true
if [ -n "$previous" ]; then
    echo "Rolling back to $previous"
    start "$previous"
fi
exit 1
