# RPN Kit browser engine bridge

This preview is independent of the mobile build and does not request network access, storage, cookies, or user data. Each calculator instance holds its own volatile memory and reset replaces that instance.

The pure Dart calculator domains are unchanged snapshots of RPN Kit revision `be5c67ab1596b33a439c67c687de3e147357130c`. The narrowly exported `Either` contract is unchanged at Flutter Core Modules revision `d32a4fa6607de09177d703e5f2c72079100f09a9` (MIT license included). The source manifest lists SHA-256 for all copied files. The HP-15C JavaScript adapter, upstream emulator, matrix implementation and sprintf source are the existing app assets, including their license and attribution notices.

Rebuild the distributable assets from the repository root with an installed Dart SDK 3.10 or newer and Python 3 (set the DART environment variable to select a specific SDK):

```sh
python3 -B engine/build.py
node --test tests/calculator.test.cjs
```

The build uses a temporary Dart package configuration, no dependency installation and no Flutter build, and retains only the static browser JavaScript and third-party notices. For only the licensed HP15C JavaScript bundle, use `python3 -B engine/build.py --javascript-only`.

Mount with a data-calculator-model container for `hp12c`, `hp12c-platinum`, `hp15c`, `ba-ii-plus` or `scientific-991`. Include the scripts in order: engines.js, hp15c.js, preview.js. All five use their actual app engines. The Scientific 991 profile selector and editable expression use the same mobile workbench. Mobile-only catalog, conversion/constant sheets, matrix register editor, clipboard, graph views, touch hold behavior and settings are not provided in this initial web preview. Programs have a browser safety cap. This is an interactive practice preview, not a claim of full platform or hardware parity. All source and license notices must be retained on redistribution.
