"""用固定種子合成南極環境與雙聲部叫聲，編碼後再讀回驗收。"""
from pathlib import Path
import subprocess
import numpy as np
from scipy.signal import butter, sosfilt

ROOT = Path(__file__).resolve().parents[1] / "public" / "audio"
ROOT.mkdir(exist_ok=True, parents=True)
FF = "C:/Program Files/FFMPEG/bin/ffmpeg.exe"
SR = 32000
rng = np.random.default_rng(418)
total = 0

def time(sec):
    return np.arange(round(SR*sec))/SR

def noise(t, low, high):
    y = sosfilt(butter(3, [low, high], fs=SR, btype="bandpass", output="sos"), rng.normal(size=len(t)))
    return y / (y.std()+1e-8)

def osc(freq):
    return np.sin(np.cumsum(freq)*(2*np.pi/SR))

def emit(name, y, loop=False):
    global total
    y = y - np.mean(y)
    if loop:
        n = SR//4
        a = np.linspace(0, np.pi/2, n)
        y[:n] = y[:n]*np.sin(a) + y[-n:]*np.cos(a)
        y = y[:-n]
    else:
        ramp = np.arange(len(y))
        y *= np.minimum(1, ramp/(SR*.004))*np.minimum(1, ramp[::-1]/(SR*.035))
    y = .67*np.tanh(y/(np.std(y)*3.1))
    file = ROOT/(name+".mp3")
    subprocess.run([FF, "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1",
                    "-i", "pipe:0", "-b:a", "64k", str(file)], input=y.astype("<f4").tobytes(), check=True)
    raw = subprocess.check_output([FF, "-v", "error", "-i", str(file), "-f", "f32le", "pipe:1"])
    data = np.frombuffer(raw, "<f4")
    peak, rms = abs(data).max(), np.sqrt(np.mean(data**2))
    print(f"{name:9} peak {peak:.3f}  RMS {rms:.3f}  {file.stat().st_size:6} B")
    assert .3 < peak < 1 and rms > .06, name
    total += file.stat().st_size

for name, f, diff, rate in [("hero", 482, 34, 10), ("mate", 632, 46, 12), ("other", 426, 25, 8.7)]:
    t = time(1.35)
    freq = f*(1+.23*np.sin(t*2.6)+.048*np.sin(t*18)+.012*noise(t,10,60))
    pulse = (.18+.82*np.maximum(0, np.sin(t*rate*6.28+.62*np.sin(11*t)))**.6)
    envelope = np.sin(t*np.pi/1.35)**.55*pulse
    y = .09*noise(t,750,3900)
    for voice in [freq, freq+diff+5*np.sin(t*32)]:
        for h, amp in enumerate([1,.64,.41,.55,.3,.17,.14,.1],1):
            y += amp*osc(voice*h)
    emit(name,y*envelope)
t = time(.76)
emit("chick", osc(2400+1100*np.sin(4*t)+110*np.sin(t*44))*np.maximum(0,np.sin(t*13))**.6)
for i in range(3):
    t = time(.26)
    crunch = noise(t,830,5200)*(.4+.6*abs(noise(t,45,220)))
    emit("step"+str(i),(crunch*.6+noise(t,82,426))*np.exp(-t*(13+i*2)))
t = time(6.25)
emit("slide",noise(t,180,1400)*(.72+.28*np.sin(14*t))+.35*noise(t,1800,6400),True)
emit("wind",noise(t,42,294)*(.77+.21*np.cos(2*t))+.28*noise(t,400,920),True)
emit("whistle",noise(t,620,1740)*.28+osc(710+64*np.sin(t*2.1))*(.3+.29*np.cos(t*4)),True)
emit("under",noise(t,36,230)+noise(t,340,1200)*.09,True)
y = noise(t,105,380)*.28
for j in range(12):
    y += osc(180+j*15+24*np.sin(t*(j+4)))*np.maximum(0,np.sin(3*t+j))**4*.28
emit("murmur",y,True)
for name, hz, sec in [("down",350,.97),("up",680,1.2),("eat",590,.24),("ice",2300,.58),("crack",3600,.28)]:
    t = time(sec)
    y = noise(t,80,hz)+.58*noise(t,hz,hz*3)
    if name in ["ice","crack"]:
        y *= np.maximum(0,np.sin(113*t+np.sin(t*42)))**3
    else:
        y += osc(hz*(.35+.51*np.exp(-8*t)))
    emit(name,y*np.exp(-3.8*t/sec))
t = time(.81)
y = np.zeros_like(t)
for j in range(11):
    u = np.maximum(0,t-rng.uniform(0,.65))
    y += np.sin(6.28*u*(rng.uniform(300,1600)+1900*u))*np.exp(-33*u)
emit("bubble",y)
emit("heart",osc(73+8*np.cos(21*t))*(np.exp(-18*t)+.65*np.exp(-22*abs(t-.26))))
t = time(.14)
emit("tap",osc(680+510*t)*np.exp(-26*t))
t = time(1.28)
y = np.zeros_like(t)
for j,f in enumerate([587,880,988,1319]):
    u = np.maximum(t-.164*j,0)
    y += np.exp(-4.7*u)*(np.sin(6.283*f*u)+.31*np.sin(12.58*f*u))
emit("win",y)
print("total",total)
assert total <= 1200000

