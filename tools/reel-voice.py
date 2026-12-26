"""Records the captions of the full-screen reels. python tools/reel-voice.py kokoro-v1.0.onnx voices-v1.0.bin
Only captions whose text changed are recorded again."""
import sys, os, re, json, subprocess, hashlib, numpy as np
from kokoro_onnx import Kokoro
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "reels"); k = Kokoro(sys.argv[1], sys.argv[2])
clean = lambda s: re.sub(r"(?<=\d),(?=\d)", "", re.sub(r"₹\s?([\d,]+)", lambda m: m[1].replace(",", "") + " rupees", s)).replace("“", "").replace("”", "").replace("’", "'")
for r in json.load(open(R + "/reels.json", encoding="utf8")):
    for lang, voice, code, lines in [("en", "af_heart", "en-us", r["en"]), ("hi", "hf_alpha", "hi", r["say"])]:
        h = hashlib.sha1("|".join(r[lang]).encode()).hexdigest()[:12]; base = f"{R}/audio/{r['id']}-{lang}"
        if os.path.exists(base + ".json") and json.load(open(base + ".json"))["h"] == h: continue
        out, t, times = [], 0.0, []
        for s in lines:
            a, sr = k.create(clean(s), voice=voice, speed=1.0, lang=code); gap = np.zeros(int(sr * .9), dtype=np.float32)
            times.append(round(t, 2)); out += [a, gap]; t += (len(a) + len(gap)) / sr
        pcm = (np.clip(np.concatenate(out), -1, 1) * 32767).astype("<i2").tobytes()
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "-", "-b:a", "48k", base + ".mp3"], input=pcm, check=True)
        json.dump({"h": h, "t": times, "d": round(t, 2)}, open(base + ".json", "w")); print(lang, r["id"], round(t, 1), "s", times, flush=True)
