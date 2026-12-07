import bpy
from pathlib import Path

ROOT = Path(r"C:\Users\Brian\.gemini\antigravity\scratch\sosc3-panopticon-game")
RAW_DIR = ROOT / "scripts" / "raw_vn_wav"
OUT_DIR = ROOT / "public" / "media" / "vn_voice"


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    wavs = sorted(RAW_DIR.glob("*.wav"))
    assert wavs, f"No WAVs found in {RAW_DIR}"

    for wav_path in wavs:
        bpy.ops.wm.read_factory_settings(use_empty=True)
        scene = bpy.context.scene
        scene.render.fps = 24
        scene.sequence_editor_create()
        snd = scene.sequence_editor.sequences.new_sound(
            name=wav_path.stem,
            filepath=str(wav_path),
            channel=1,
            frame_start=1,
        )
        scene.frame_start = 1
        scene.frame_end = max(24, int(snd.frame_duration) + 4)
        out_mp3 = OUT_DIR / f"{wav_path.stem}.mp3"
        bpy.ops.sound.mixdown(
            filepath=str(out_mp3),
            check_existing=False,
            container="MP3",
            codec="MP3",
            bitrate=128,
            accuracy=1024,
        )
        print(f"COMPRESSED: {out_mp3.name} ({out_mp3.stat().st_size//1024} KB)")


if __name__ == "__main__":
    main()
