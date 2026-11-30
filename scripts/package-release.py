"""Package static output, including .htaccess, and save a verification manifest."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import hashlib
import json
import sys

root = Path(__file__).resolve().parent.parent
name = sys.argv[1] if len(sys.argv) > 1 else "dist-aloha-release.zip"
assert name.startswith("dist-") and name.endswith(".zip") and "/" not in name
archive = root / name
manifest = []
with ZipFile(archive, "w", ZIP_DEFLATED) as bundle:
    for path in sorted((root / "dist").rglob("*")):
        if not path.is_file() or path.name == ".DS_Store" or path.name.startswith("._"):
            continue
        relative = path.relative_to(root / "dist").as_posix()
        assert not relative.startswith((".env", "src/", "node_modules/"))
        bundle.write(path, relative)
        manifest.append({"path": relative, "bytes": path.stat().st_size,
                         "sha256": hashlib.sha256(path.read_bytes()).hexdigest()})
with ZipFile(archive) as bundle:
    assert bundle.testzip() is None
    names = bundle.namelist()
    assert ".htaccess" in names and "404.html" in names
    for route in ["", "residence/", "amenities/", "layouts/", "contact/",
                  "privacy-policy/", "terms-and-conditions/"]:
        assert route + "index.html" in names
report = {"archive": str(archive), "sha256": hashlib.sha256(archive.read_bytes()).hexdigest(),
          "bytes": archive.stat().st_size, "files": manifest}
evidence = root / "design/review"
evidence.mkdir(parents=True, exist_ok=True)
(evidence / "release-manifest.json").write_text(json.dumps(report, indent=2) + "\n")
print(f"Packaged {len(manifest)} files: {archive.name}; SHA-256 {report['sha256']}")
