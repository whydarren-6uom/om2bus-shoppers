"""Update tracked Pages output or check it without writing. Never pushes."""
import argparse
from build import ROOT, render

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--check', action='store_true')
args = parser.parse_args()
for name, data in render().items():
    target = ROOT / name
    if target.exists() and target.read_bytes() == data:
        continue
    if args.check:
        raise SystemExit(f'{name} is stale. Run python3 tools/sync_repo.py')
    target.write_bytes(data)
    print('Updated', name)
