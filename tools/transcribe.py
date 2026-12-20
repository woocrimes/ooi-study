"""Transcribe the OOI lecture recordings (Dutch) with faster-whisper.
Usage: python transcribe.py <audio_dir> <out_dir>
Writes <out_dir>/<name>.txt with [hh:mm:ss] timestamps per segment. Skips files already done.
"""
import os, sys, time, glob

# make pip-installed CUDA libs (nvidia-cublas-cu12, nvidia-cudnn-cu12) findable on Windows
try:
    import nvidia.cublas, nvidia.cudnn
    for mod in (nvidia.cublas, nvidia.cudnn):
        for p in mod.__path__:
            b = os.path.join(p, "bin")
            if os.path.isdir(b):
                os.add_dll_directory(b)
                os.environ["PATH"] = b + os.pathsep + os.environ["PATH"]
except ImportError:
    pass

from faster_whisper import WhisperModel
import av, numpy as np

def decode(path, sr=16000):
    """Decode to 16 kHz mono float32 (faster-whisper's own decoder breaks on PyAV >= 15)."""
    chunks = []
    with av.open(path) as c:
        res = av.AudioResampler(format="s16", layout="mono", rate=sr)
        for frame in c.decode(audio=0):
            for f in res.resample(frame):
                chunks.append(f.to_ndarray().reshape(-1))
        for f in res.resample(None):
            chunks.append(f.to_ndarray().reshape(-1))
    return np.concatenate(chunks).astype(np.float32) / 32768.0

audio_dir, out_dir = sys.argv[1], sys.argv[2]
os.makedirs(out_dir, exist_ok=True)

def load():
    try:
        m = WhisperModel("large-v3-turbo", device="cuda", compute_type="int8_float16")
        print("model: large-v3-turbo on GPU", flush=True)
        return m
    except Exception as e:
        print("GPU failed (%s); falling back to CPU 'small'" % e, flush=True)
        return WhisperModel("small", device="cpu", compute_type="int8")

model = load()
files = sorted(glob.glob(os.path.join(audio_dir, "*.m4a")))
print("%d files" % len(files), flush=True)
for f in files:
    name = os.path.splitext(os.path.basename(f))[0]
    out = os.path.join(out_dir, name + ".txt")
    if os.path.exists(out):
        print("skip", name, flush=True)
        continue
    t0 = time.time()
    segs, info = model.transcribe(decode(f), language="nl", vad_filter=True, beam_size=5,
                                  initial_prompt="Hoorcollege Organiseren, Ondernemen en Innoveren, sociaal werk, UCLL. Examen, examenvraag, vzw, OGSM, theory of change, effectuation.")
    tmp = out + ".part"
    with open(tmp, "w", encoding="utf-8") as fh:
        for s in segs:
            h, r = divmod(int(s.start), 3600); m, sec = divmod(r, 60)
            fh.write("[%02d:%02d:%02d] %s\n" % (h, m, sec, s.text.strip()))
    os.replace(tmp, out)
    print("done %s (%.0f min audio in %.0f min)" % (name, info.duration / 60, (time.time() - t0) / 60), flush=True)
print("ALL DONE", flush=True)
