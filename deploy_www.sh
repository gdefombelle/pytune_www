#!/bin/bash
# PyTune — lancement depuis la plateforme.
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
platform="${PYTUNE_PLATFORM:-$here/../../PYTUNE-PLATFORM}"
exec "$platform/deploy.sh" www "$@"
