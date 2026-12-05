#!/usr/bin/env python3
"""Apply CartelMon's Android application identity before building the APK."""
from pathlib import Path
import re
import sys

root = Path(__file__).resolve().parents[1] / "GuardianMonsters" / "GuardianMonsters"
gradle_file = root / "android" / "build.gradle"
strings_file = root / "android" / "res" / "values" / "strings.xml"

if not gradle_file.is_file() or not strings_file.is_file():
    sys.exit("No se encontró el proyecto Android del submódulo. Clona con --recurse-submodules.")

gradle = gradle_file.read_text(encoding="utf-8")
gradle, app_count = re.subn(
    r'applicationId\s+"[^"]+"',
    'applicationId "com.sergiooficial.cartelmon"',
    gradle,
    count=1,
)
gradle, version_count = re.subn(
    r'versionName\s+"[^"]+"',
    'versionName "0.1.0"',
    gradle,
    count=1,
)
if app_count != 1 or version_count != 1:
    sys.exit("No se pudo aplicar la identidad Android: cambió la estructura de build.gradle.")

strings = strings_file.read_text(encoding="utf-8")
strings, name_count = re.subn(
    r'<string name="app_name">.*?</string>',
    '<string name="app_name">CartelMon</string>',
    strings,
    count=1,
)
if name_count != 1:
    sys.exit("No se encontró app_name en strings.xml.")

gradle_file.write_text(gradle, encoding="utf-8")
strings_file.write_text(strings, encoding="utf-8")
print("Identidad CartelMon aplicada: com.sergiooficial.cartelmon · 0.1.0")
