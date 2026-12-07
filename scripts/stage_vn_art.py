from pathlib import Path
from PIL import Image, ImageOps

ARTIFACTS = Path(r"C:\Users\Brian\.gemini\antigravity\brain\d4cb9150-d52f-4e39-b33b-306b2e7c68a8")
OUT_DIR = Path(r"C:\Users\Brian\.gemini\antigravity\scratch\sosc3-panopticon-game\public\media\vn")

ART_MAP = {
    "01_dorm_mirror.jpg": "vn_01_dorm_mirror_1796614230973.jpg",
    "01a_wear.jpg": "vn_01a_wear_1796614321646.jpg",
    "01b_safe.jpg": "vn_01b_safe_1796614345349.jpg",
    "02_hallway.jpg": "vn_02_hallway_1796614323369.jpg",
    "02a_speak.jpg": "vn_02a_speak_1796614709136.jpg",
    "02b_quiet.jpg": "vn_02b_quiet_1796614347512.jpg",
    "03_night_phone.jpg": "vn_03_night_phone_1796614348589.jpg",
    "03a_truth.jpg": "vn_03a_truth_1796614718218.jpg",
    "03b_hide.jpg": "vn_03b_hide_1796614710663.jpg",
    "04_end_free.jpg": "vn_04_end_free_1796614769181.jpg",
    "04_end_middle.jpg": "vn_04_end_middle_1796614789362.jpg",
    "04_end_trapped.jpg": "vn_04_end_trapped_1796614770389.jpg",
}


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for out_name, src_name in ART_MAP.items():
        src = ARTIFACTS / src_name
        assert src.exists(), f"Missing source art: {src}"
        dest = OUT_DIR / out_name
        with Image.open(src) as im:
            rgb = im.convert("RGB")
            fitted = ImageOps.fit(rgb, (1280, 720), method=Image.Resampling.LANCZOS)
            fitted.save(dest, "JPEG", quality=92, optimize=True)
        with Image.open(dest) as chk:
            assert chk.size == (1280, 720), f"Bad size on {dest}: {chk.size}"
        print(f"STAGED_OK: {dest.name} ({dest.stat().st_size // 1024} KB, 1280x720)")
    print(f"ALL {len(ART_MAP)} VN ARTWORKS NORMALIZED TO {OUT_DIR}")


if __name__ == "__main__":
    main()
