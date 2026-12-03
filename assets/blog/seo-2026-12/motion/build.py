# Generuje projekty HyperFrames z agent.tpl.html i automat.tpl.html:
# *-reel/ (1080x1920, IG Reels + Story) i *-square/ (1080x1080, FB). Edytuj szablon, potem `python3 build.py`.
import json, os
HF = {"$schema": "https://hyperframes.heygen.com/schema/hyperframes.json",
      "registry": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry",
      "paths": {"blocks": "compositions", "components": "compositions/components", "assets": "assets"},
      "media": {"autoProxy": True}}
SAFE = {"reel": dict(H=1920, SAFE_TOP=270, SAFE_BOTTOM=400, HEAD=176), "square": dict(H=1080, SAFE_TOP=80, SAFE_BOTTOM=80, HEAD=150)}
EXTRA = {
    "agent":   {"reel": dict(ROWH=250, MAP=420, TXT=112), "square": dict(ROWH=220, MAP=330, TXT=92)},
    "automat": {"reel": dict(NUM=400, TILE=112, GAP=14, CAP=45, Q=128, QS=59), "square": dict(NUM=270, TILE=66, GAP=12, CAP=42, Q=112, QS=58)},
}
base = open("base.css", encoding="utf-8").read()
for piece, formats in EXTRA.items():
    src = open(f"{piece}.tpl.html", encoding="utf-8").read().replace("{{BASE}}", base)
    for fmt, extra in formats.items():
        name = f"{piece}-{fmt}"
        os.makedirs(name, exist_ok=True)
        if not os.path.lexists(f"{name}/assets"):
            os.symlink("../assets", f"{name}/assets")
        out = src
        for k, v in {**SAFE[fmt], **extra, "FMT": fmt}.items():
            out = out.replace("{{%s}}" % k, str(v))
        open(f"{name}/index.html", "w", encoding="utf-8").write(out)
        json.dump(HF, open(f"{name}/hyperframes.json", "w"), indent=2)
        json.dump({"id": name, "name": name}, open(f"{name}/meta.json", "w"))
        print("wrote", name)
