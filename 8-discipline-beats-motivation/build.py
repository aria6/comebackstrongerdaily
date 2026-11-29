"""Satu perintah: generate audio -> render -> bersih-bersih.
Video: output/8-discipline-beats-motivation.mp4
Thumbnail: output/thumbnail/8-discipline-beats-motivation.png

    python build.py               # build video + thumbnail + caption
    python build.py --thumbnail   # hanya thumbnail (cepat, tanpa audio & video)
    python build.py --caption     # hanya caption .txt + meta .json
    python build.py --studio      # preview di Remotion Studio (tanpa render)
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
from buildkit import main  # noqa: E402

main(__file__, ROOT / "output", [("Video", "8-discipline-beats-motivation.mp4"), ("Thumb", "8-discipline-beats-motivation.png")])
