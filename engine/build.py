from pathlib import Path
import json
import os
import subprocess
import sys
import tempfile

root = Path(__file__).resolve().parents[1]
engine = root / "engine"
assets = root / "assets" / "calculator"
source = engine / "vendor" / "rpn_kit" / "assets" / "hp15c"
assets.mkdir(parents=True, exist_ok=True)

scripts = "\n".join((source / name).read_text() for name in (
    "sprintf.js", "matrix.js", "hp15c.js", "adapter.js"
))
(assets / "hp15c.js").write_text("globalThis.rpnKitHp15Factory = function () {\n" + scripts + "\n};\n")
for name in ("LICENSE", "NOTICE.txt", "README.txt"):
    (assets / ("hp15c-" + name)).write_bytes((source / name).read_bytes())
(assets / "flutter-core-modules-LICENSE").write_bytes(
    (engine / "vendor" / "flutter_core_modules" / "LICENSE").read_bytes()
)

if "--javascript-only" not in sys.argv:
    with tempfile.TemporaryDirectory(prefix="rpn-kit-web-") as directory:
        scratch = Path(directory)
        packages = scratch / "package_config.json"
        packages.write_text(json.dumps({
            "configVersion": 2,
            "packages": [{
                "name": "flutter_core_modules",
                "rootUri": (engine / "vendor" / "flutter_core_modules").as_uri() + "/",
                "packageUri": "lib/",
                "languageVersion": "3.10"
            }]
        }))
        output = scratch / "engines.js"
        subprocess.run([
            os.environ.get("DART", "dart"), "compile", "js", "-O2", "--no-source-maps",
            f"--packages={packages}", "-o", str(output), str(engine / "bridge.dart")
        ], check=True, env={**os.environ, "CI": "true"})
        (assets / "engines.js").write_bytes(output.read_bytes())
