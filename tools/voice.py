"""Records the narration. Needs: pip install kokoro-onnx soundfile, ffmpeg, and the two Kokoro v1.0 model files.
   node build.mjs --script script.json && python tools/voice.py script.json kokoro-v1.0.onnx voices-v1.0.bin en,hi
Only ideas whose text changed are recorded again."""
import sys, os, re, json, subprocess, numpy as np
from kokoro_onnx import Kokoro
script, model, voices, langs = sys.argv[1:5]
here = os.path.dirname(os.path.abspath(__file__))
VOICES = {"en": ("af_heart", "en-us"), "hi": ("hf_alpha", "hi")}
k = Kokoro(model, voices)
def clean(s):
    s = re.sub(r"₹\s?([\d,]+)", lambda m: m[1].replace(",", "") + " rupees", s)
    return re.sub(r"(?<=\d),(?=\d)", "", s).replace("___", "blank")
items = json.load(open(script)); order = {}
for it in items: order.setdefault(it["id"], len(order))
for it in sorted(items, key=lambda x: (order[x["id"]], x["l"])):  # both languages side by side
    lang = it["l"]
    if lang not in langs.split(","): continue
    VOICE, CODE = VOICES[lang]; root = os.path.join(here, "..", "src", "audio", lang); os.makedirs(root, exist_ok=True)
    base = os.path.join(root, it["id"])
    if os.path.exists(base + ".json") and json.load(open(base + ".json"))["h"] == it["h"]: continue
    if lang == "hi" and len(it.get("say") or []) != len(it["s"]): print("skipped, no Hindi script:", it["id"]); continue
    lines = it.get("say") or it["s"]; out, t, times = [], 0.0, []
    for n, s in enumerate(lines):
        a, sr = k.create(clean(s), voice=VOICE, speed=1.0, lang=CODE)
        gap = np.zeros(int(sr * (.75 if n == 0 else .28)), dtype=np.float32)
        times.append(round(t, 2)); out += [a, gap]; t += (len(a) + len(gap)) / sr
    pcm = (np.clip(np.concatenate(out), -1, 1) * 32767).astype("<i2").tobytes()
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "-", "-b:a", "40k", base + ".mp3"], input=pcm, check=True)
    json.dump({"h": it["h"], "t": times}, open(base + ".json", "w")); print(lang, it["id"], round(t), "s", flush=True)
