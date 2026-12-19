"""Check owner-supplied project images before including them in the static site."""
import sys
import warnings
from pathlib import Path
from PIL import Image

formats = {".png": "PNG", ".jpg": "JPEG", ".jpeg": "JPEG", ".webp": "WEBP"}
for filename in sys.argv[1:]:
    path = Path(filename)
    with warnings.catch_warnings():
        warnings.simplefilter("error", Image.DecompressionBombWarning)
        with Image.open(path) as image:
            if image.format != formats.get(path.suffix.lower()):
                raise ValueError(f"{path.name}: image content and file extension differ")
            width, height = image.size
            if min(width, height) < 32 or max(width, height) > 5000 or width * height > 16_000_000:
                raise ValueError(f"{path.name}: use 32–5000 pixels per side, up to 16 megapixels")
            if max(width / height, height / width) > 12:
                raise ValueError(f"{path.name}: image aspect ratio exceeds 12:1")
            if getattr(image, "n_frames", 1) != 1:
                raise ValueError(f"{path.name}: supply a still preview image")
            image.verify()
        with Image.open(path) as image:
            image.load()
