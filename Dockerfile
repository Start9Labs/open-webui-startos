FROM node:24.24.0-bookworm-slim@sha256:115c0283a4266dd3efe6c0cd3841738842d8fd66fb8b4fd2eebbaee2ff7d27b8 AS node
FROM ghcr.io/open-webui/open-webui:0.14.0@sha256:91698f9fdb11b70a07db780f95a1d4dd06ffdfa36a0830424bb0ff4312e12c10

# Patch Python Playwright's bundled executable, not system or frontend Node.
RUN --mount=from=node,source=/usr/local/bin/node,target=/tmp/playwright-node \
    /usr/local/bin/python - <<'PY'
import shutil
import subprocess
from playwright._impl._driver import compute_driver_executable


def node_version(binary):
    version = subprocess.check_output([binary, '--version'], text=True).strip()
    return tuple(map(int, version.removeprefix('v').split('.')))


node, _ = compute_driver_executable()
new = node_version('/tmp/playwright-node')
old = node_version(node)
assert old[0] == new[0] and old < new, (old, new)
shutil.copy('/tmp/playwright-node', node)
assert node_version(node) == new
PY

# Plugin requirements use this interpreter's pip, including its vendored certifi.
# Bootstrap through system trust without pip's stale vendored roots.
RUN /usr/local/bin/python -m pip --isolated install --no-cache-dir --upgrade \
    --use-deprecated=legacy-certs --cert /etc/ssl/certs/ca-certificates.crt 'pip==26.3.1'

RUN /usr/local/bin/python - <<'PY'
import hashlib
import re
import ssl
from pip._vendor import certifi

for bundle in (certifi.where(), ssl.get_default_verify_paths().cafile):
    certs = re.findall(r'-----BEGIN CERTIFICATE-----.*?-----END CERTIFICATE-----', open(bundle).read(), re.S)
    assert certs
    assert all(hashlib.sha256(ssl.PEM_cert_to_DER_cert(cert)).hexdigest() !=
               '86a1ecba089c4a8d3bbe2734c612ba341d813e043cf9e8a862cd5c57a36bbe6b' for cert in certs), bundle
PY
