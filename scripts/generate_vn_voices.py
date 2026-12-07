import argparse
import base64
import json
import os
import sys
import time
import urllib.error
import urllib.request
import wave
from pathlib import Path
from typing import Any

import numpy as np

ROOT = Path(r"C:\Users\Brian\.gemini\antigravity\scratch\sosc3-panopticon-game")
RAW_WAV_DIR = ROOT / "scripts" / "raw_vn_wav"
MODEL = "gemini-3.1-flash-tts-preview"
ENDPOINT = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
SAMPLE_RATE = 24000

VN_VOICE_LINES = [
    ("vn_01", "warm reflective morning inner monologue", "Umaga na naman dito sa dorm. Habang nakatingin ako sa salamin, parang may boses sa isip ko na laging nagbabantay sa bawat suot at galaw ko. Sabi nito, ayusin mo iyan, baka may masabi na naman sila."),
    ("vn_01a", "relieved calm quietly confident morning tone", "Huminga ako nang malalim at isinuot ang gusto ko. Hindi ko na kailangang humingi ng permiso sa tingin ng ibang tao bago ako lumabas ng pinto."),
    ("vn_01b", "soft hesitant slightly heavy tone", "Ibinaba ko na lang at nagpalit ng simpleng damit. Walang pupuna sa akin ngayon, pero bakit parang mas bumigat ang pakiramdam ko bago pa magsimula ang araw?"),
    ("vn_02", "observant empathetic conversational college tone", "Pagdating sa pasilyo ng klase, may narinig akong tawanan. Pinagtatawanan nila si Sam dahil lang sa kilos at pananamit niya. Sabi ng isa, tumahimik ka na lang kung ayaw mong mapahiya."),
    ("vn_02a", "firm warm sincere tone with quiet courage", "Lumapit ako at tumabi kay Sam. Sabi ko, tama na iyan, walang nakakatawa. Biglang natahimik ang lahat, at sa unang pagkakataon, nakita kong ngumiti si Sam nang may ginhawa."),
    ("vn_02b", "quiet regretful introspective tone", "Yumuko na lang ako at naglakad nang mabilis. Ayokong madamay, ayokong ako ang sunod na pag-usapan. Pero habang papalayo ako, ramdam ko ang bigat ng katahimikan ko."),
    ("vn_03", "tired late-night honest tone", "Pagsapit ng gabi, hindi pa rin tapos ang ingay. Puno ng parinig ang telepono ko, at kahit sa pamilya, ang paalala ay pareho lang: huwag ka nang mag-ingay, sumunod ka na lang para walang masabi ang mga tao."),
    ("vn_03a", "clear relieved hopeful night tone", "Ibinaba ko ang telepono at binuksan ang bintana. Hindi kasalanan ang maging totoo sa sarili. Kung puro takot ang pakikinggan ko, kailan ako talaga mabubuhay nang malaya?"),
    ("vn_03b", "hushed somber wistful tone", "Pinatay ko ang ilaw at nanahimik sa dilim. Mas madaling sumunod at itago ang tunay mong nararamdaman, pero sa loob-loob ko, alam kong may unti-unting nawawala sa akin."),
    ("vn_04_free", "bright peaceful uplifting morning tone", "Kinaumagahan sa parke, magaan ang simoy ng hangin. Habang naglalakad kami ni Sam sa ilalim ng mga puno, naintindihan ko na: tao lang din ang gumawa ng mga lumang kahon na iyon, at kaya nating lumabas at bumuo ng mas malayang mundo."),
    ("vn_04_middle", "calm bittersweet contemplative tone", "Kinaumagahan, maayos naman ang lahat sa panlabas. Tanggap ako ng mga tao hangga't tahimik ako, mabait, at hindi kumokontra. Pero alam kong hindi ito tunay na kalayaan, kundi hanggang pagtanggap lang kapag sumusunod ka."),
    ("vn_04_trapped", "quiet sober haunting reflection", "Kinabukasan, nakatayo na naman ako sa harap ng parehong salamin. Walang ibang tao sa kuwarto, walang nagbabawal, pero ako na mismo ang nagbabantay at nagkukulong sa sarili ko."),
]

PAIRS = [
    (VN_VOICE_LINES[0], VN_VOICE_LINES[1]),
    (VN_VOICE_LINES[2], VN_VOICE_LINES[3]),
    (VN_VOICE_LINES[4], VN_VOICE_LINES[5]),
    (VN_VOICE_LINES[6], VN_VOICE_LINES[7]),
    (VN_VOICE_LINES[8], VN_VOICE_LINES[9]),
    (VN_VOICE_LINES[10], VN_VOICE_LINES[11]),
]


def find_audio_part(obj: Any) -> tuple[str, str] | None:
    if isinstance(obj, dict):
        inline = obj.get("inlineData") or obj.get("inline_data")
        if isinstance(inline, dict) and isinstance(inline.get("data"), str):
            return inline.get("mimeType") or inline.get("mime_type") or "", inline["data"]
        for v in obj.values():
            found = find_audio_part(v)
            if found:
                return found
    elif isinstance(obj, list):
        for item in obj:
            found = find_audio_part(item)
            if found:
                return found
    return None


def call_tts(api_key: str, voice_name: str, prompt_text: str) -> bytes:
    payload = json.dumps({
        "contents": [{"parts": [{"text": prompt_text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {"voiceName": voice_name}
                }
            },
        },
    }).encode("utf-8")

    req = urllib.request.Request(
        ENDPOINT,
        data=payload,
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
        },
        method="POST",
    )

    for attempt in range(1, 4):
        raw_json = None
        for http_try in range(1, 5):
            try:
                with urllib.request.urlopen(req, timeout=60) as resp:
                    raw_json = json.loads(resp.read().decode("utf-8"))
                break
            except urllib.error.HTTPError as err:
                body = err.read().decode("utf-8", errors="replace")
                if err.code == 429 and "per minute" in body.lower() and http_try < 4:
                    print(f"RPM_BACKOFF (attempt {http_try}/4): sleeping 24s...", flush=True)
                    time.sleep(24.0)
                    continue
                raise RuntimeError(f"HTTP {err.code}: {body[:500]}") from err

        found = find_audio_part(raw_json)
        if found:
            mime, b64 = found
            pcm_bytes = base64.b64decode(b64)
            print(f"API_OK mime={mime} bytes={len(pcm_bytes)} (~{len(pcm_bytes)/(SAMPLE_RATE*2):.2f}s)", flush=True)
            return pcm_bytes

        cands = (raw_json or {}).get("candidates", [])
        print(f"NO_AUDIO_ATTEMPT {attempt}/3 candidates={json.dumps(cands)[:400]}", flush=True)
        if attempt < 3:
            time.sleep(22.0)

    raise RuntimeError(f"No inline audio data after 3 attempts: {json.dumps(raw_json)[:500]}")


def trim_segment(samples: np.ndarray, head_pad_s: float = 0.15, tail_pad_s: float = 0.35) -> np.ndarray:
    floats = samples.astype(np.float32) / 32768.0
    hop = int(SAMPLE_RATE * 0.01)  # 10ms
    win = int(SAMPLE_RATE * 0.025)
    n_hops = max(1, (len(floats) - win) // hop + 1)
    rms = np.array([
        np.sqrt(np.mean(floats[i * hop : i * hop + win] ** 2))
        for i in range(n_hops)
    ])
    active = np.where(rms > 0.012)[0]
    if len(active) == 0:
        return samples
    start_idx = max(0, active[0] * hop - int(SAMPLE_RATE * head_pad_s))
    end_idx = min(len(samples), (active[-1] * hop + win) + int(SAMPLE_RATE * tail_pad_s))
    seg = samples[start_idx:end_idx].copy()
    # Gentle 10ms fade at edges to avoid clicks
    fade = min(int(SAMPLE_RATE * 0.01), len(seg) // 4)
    if fade > 0:
        ramp_in = np.linspace(0.0, 1.0, fade)
        ramp_out = np.linspace(1.0, 0.0, fade)
        seg[:fade] = (seg[:fade].astype(np.float32) * ramp_in).astype(np.int16)
        seg[-fade:] = (seg[-fade:].astype(np.float32) * ramp_out).astype(np.int16)
    return seg


def save_wav(path: Path, samples: np.ndarray) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(samples.tobytes())


def slice_pair(pcm_bytes: bytes, text1: str, text2: str) -> tuple[np.ndarray, np.ndarray, float]:
    samples = np.frombuffer(pcm_bytes, dtype=np.int16)
    floats = samples.astype(np.float32) / 32768.0

    # Trim outer dead silence first so word ratio maps cleanly to speech duration
    hop = int(SAMPLE_RATE * 0.01)  # 10ms
    win = int(SAMPLE_RATE * 0.025)
    n_hops = max(1, (len(floats) - win) // hop + 1)
    rms = np.array([
        np.sqrt(np.mean(floats[i * hop : i * hop + win] ** 2))
        for i in range(n_hops)
    ])
    active = np.where(rms > 0.012)[0]
    outer_start = max(0, active[0] * hop - int(SAMPLE_RATE * 0.15)) if len(active) else 0
    outer_end = min(len(samples), active[-1] * hop + win + int(SAMPLE_RATE * 0.25)) if len(active) else len(samples)
    core = samples[outer_start:outer_end]

    core_floats = core.astype(np.float32) / 32768.0
    c_hops = max(1, (len(core_floats) - win) // hop + 1)
    c_rms = np.array([
        np.sqrt(np.mean(core_floats[i * hop : i * hop + win] ** 2))
        for i in range(c_hops)
    ])

    w1 = len(text1.split())
    w2 = len(text2.split())
    expected_ratio = w1 / max(1, w1 + w2)

    # Identify silence runs inside [0.22, 0.78]
    silent_mask = c_rms < 0.008
    runs: list[tuple[int, int, float, float]] = []  # (start_hop, end_hop, dur_s, mid_ratio)
    i = 0
    while i < len(silent_mask):
        if silent_mask[i]:
            j = i
            while j < len(silent_mask) and silent_mask[j]:
                j += 1
            dur_s = (j - i) * 0.01
            mid_ratio = ((i + j) * 0.5) / max(1, len(c_rms))
            if 0.22 <= mid_ratio <= 0.78 and dur_s >= 0.28:
                runs.append((i, j, dur_s, mid_ratio))
            i = j
        else:
            i += 1

    print(f"SLICE_SEARCH expected_ratio={expected_ratio:.3f} candidates={[(round(d,2), round(m,3)) for _,_,d,m in runs]}", flush=True)

    valid_long = [r for r in runs if r[2] >= 0.35]
    pool = valid_long if valid_long else runs
    if pool:
        # Score strongly rewards duration above 0.5s while preferring proximity to expected word ratio
        best = max(pool, key=lambda r: min(r[2], 2.5) * 1.4 - abs(r[3] - expected_ratio) * 3.0)
        split_hop = (best[0] + best[1]) // 2
        best_dur = best[2]
    else:
        lo_hop = int(0.25 * c_hops)
        hi_hop = int(0.75 * c_hops)
        sub = c_rms[lo_hop:hi_hop]
        split_hop = lo_hop + int(np.argmin(sub))
        best_dur = 0.0

    split_sample = min(len(core) - 1, max(1, split_hop * hop))
    seg1 = trim_segment(core[:split_sample])
    seg2 = trim_segment(core[split_sample:])
    return seg1, seg2, best_dur


def synth_pair(api_key: str, voice_name: str, pair_idx: int) -> None:
    (id1, style1, text1), (id2, style2, text2) = PAIRS[pair_idx]
    out1 = RAW_WAV_DIR / f"{id1}.wav"
    out2 = RAW_WAV_DIR / f"{id2}.wav"

    prompt = (
        f"Speak naturally in everyday Filipino Tagalog like a sincere 20-year-old Filipino college student from Los Banos. "
        f"Read ONLY the two Filipino transcripts aloud with natural phrasing and pronunciation. "
        f"Do not read brackets or labels. Wait for a clear long silent pause between the first and second line.\n\n"
        f"[pause]\n"
        f"{text1}\n\n"
        f"[long pause] [long pause]\n\n"
        f"{text2}\n"
    )
    print(f"SYNTH_PAIR {pair_idx}: {id1} + {id2} (voice={voice_name})...", flush=True)
    pcm = call_tts(api_key, voice_name, prompt)
    seg1, seg2, gap_s = slice_pair(pcm, text1, text2)
    save_wav(out1, seg1)
    save_wav(out2, seg2)
    print(
        f"PAIR_SAVED {pair_idx}: {out1.name} ({len(seg1)/SAMPLE_RATE:.2f}s) | "
        f"{out2.name} ({len(seg2)/SAMPLE_RATE:.2f}s) | gap={gap_s:.2f}s",
        flush=True,
    )


def synth_single(api_key: str, voice_name: str, vid: str, text: str) -> None:
    out = RAW_WAV_DIR / f"{vid}.wav"
    prompt = (
        "Speak naturally in everyday Filipino Tagalog like a sincere 20-year-old Filipino college student from Los Banos. "
        "Read ONLY the Filipino transcript aloud with clear natural pronunciation:\n\n"
        f"{text}"
    )
    pcm = call_tts(api_key, voice_name, prompt)
    samples = np.frombuffer(pcm, dtype=np.int16)
    seg = trim_segment(samples)
    save_wav(out, seg)
    print(f"SINGLE_SAVED: {out.name} ({len(seg)/SAMPLE_RATE:.2f}s)", flush=True)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--voice", default="Puck", help="Prebuilt Gemini TTS voice name (e.g. Puck, Orus, Achird)")
    parser.add_argument("--only-pair", type=int, default=None, help="Synthesize only pair index 0..5")
    parser.add_argument("--clean", action="store_true", help="Remove existing WAVs in raw_vn_wav before generating")
    parser.add_argument("--single-id", default=None, help="Synthesize only one clip id (e.g. vn_01)")
    args = parser.parse_args()

    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY env var not set")

    if args.clean and RAW_WAV_DIR.exists():
        for old in RAW_WAV_DIR.glob("*.wav"):
            old.unlink()
    RAW_WAV_DIR.mkdir(parents=True, exist_ok=True)

    if args.single_id:
        match = next((row for row in VN_VOICE_LINES if row[0] == args.single_id), None)
        if not match:
            raise SystemExit(f"Unknown clip id: {args.single_id}")
        synth_single(api_key, args.voice, match[0], match[2])
        return

    if args.only_pair is not None:
        synth_pair(api_key, args.voice, args.only_pair)
        return

    for idx, ((id1, _, _), (id2, _, _)) in enumerate(PAIRS):
        if (RAW_WAV_DIR / f"{id1}.wav").exists() and (RAW_WAV_DIR / f"{id2}.wav").exists():
            print(f"SKIP_PAIR {idx}: {id1}, {id2} already exist", flush=True)
            continue
        synth_pair(api_key, args.voice, idx)
        if idx < len(PAIRS) - 1:
            print("Sleeping 22s for RPM safety...", flush=True)
            time.sleep(22.0)

    print("ALL_VN_WAVS_COMPLETE", flush=True)


if __name__ == "__main__":
    main()
