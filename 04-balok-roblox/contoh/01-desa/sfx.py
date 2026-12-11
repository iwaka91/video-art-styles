# Efek suara contoh 8 detik (sintesis, bebas hak cipta). Pakai: python3 sfx.py KELUAR.wav  (butuh numpy dan scipy)
import sys,numpy as np,wave
from scipy.signal import butter,sosfilt
SR=44100;END=8.0;N=int(END*SR);rng=np.random.default_rng(7);tt=np.arange(N)/SR;out=np.zeros(N)
def noise(n):return rng.standard_normal(n)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def add(t0,sig,g=1.0):
    i=int(t0*SR);j=min(N,i+len(sig))
    if 0<=i<N:out[i:j]+=sig[:j-i]*g
def env(t0,t1,fi=0.3,fo=0.3):return np.clip((tt-t0)/fi,0,1)*np.clip((t1-tt)/fo,0,1)
# suasana: angin + kicau burung
out+=lp(noise(N),380)*0.22*(0.7+0.3*np.sin(tt*0.8))
def chirp(t,f0,g):
    n=int(0.08*SR);x=np.arange(n)/SR;f=f0+1600*x/0.08;add(t,np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*x/0.08)**2,g)
for k in range(12):
    t=0.3+k*0.55+0.15*np.sin(k*1.9)
    if t<4.4:chirp(t,2700+500*np.sin(k*2.1),0.045);chirp(t+0.11,3000+400*np.cos(k),0.035)
# whoosh di tiap pergantian adegan
def whoosh(t,d,g):
    n=int(d*SR);x=np.arange(n)/SR;add(t,bp(noise(n),300,3800)*np.sin(np.pi*x/d)**2,g)
whoosh(0.0,0.8,0.32)
for c in [1.6,3.0,4.5,6.0]:whoosh(c-0.3,0.6,0.3)
# pop teks dan kemunculan
def pop(t,f=520,g=0.25):
    n=int(0.2*SR);x=np.arange(n)/SR;add(t,np.sin(2*np.pi*(f+800*x)*x)*np.exp(-x*22),g)
pop(0.12,600);pop(0.28,520);pop(0.44,700)
pop(1.62,440,0.3);pop(2.02,820,0.16)            # karakter muncul, mendarat
for k in range(4):pop(2.0+k*0.22,900+80*k,0.06) # lambaian tangan
# langkah sapi dan cangkul
def thud(t,g,f=140):
    n=int(0.12*SR);x=np.arange(n)/SR;add(t,(np.sin(2*np.pi*f*x)+lp(noise(n),900)*0.6)*np.exp(-x*38),g)
for k in range(9):thud(3.05+k*0.16,0.16,120)
for k in range(3):thud(3.15+k*0.62,0.22,180)
# suara sapi (moo)
def moo(t,d=0.85,g=0.32):
    n=int(d*SR);x=np.arange(n)/SR;f0=135-30*x/d+6*np.sin(2*np.pi*5*x);ph=2*np.pi*np.cumsum(f0)/SR
    s=sum(np.sin(ph*h)/h**0.8 for h in range(1,12));s=bp(s,180,1500)+bp(s,600,900)*0.6
    a=np.clip(x/0.12,0,1)*np.clip((d-x)/0.25,0,1);add(t,s*a/np.max(np.abs(s)),g)
moo(3.55)
# api dupa (gemeretak) dan genta
cr=bp(noise(N),1500,6000)*(rng.random(N)>0.9985);out+=sosfilt(butter(2,3000,'low',fs=SR,output='sos'),np.convolve(cr,np.exp(-np.arange(300)/40),'same'))*0.5*env(4.5,6.0,0.1,0.15)
out+=lp(noise(N),500)*0.12*env(4.5,6.0,0.1,0.15)
def bell(t,f,g,d=1.6):
    n=int(d*SR);x=np.arange(n)/SR;s=sum(a*np.sin(2*np.pi*f*r*x)*np.exp(-x*k) for r,a,k in [(1,1,3),(2.76,0.5,5),(5.4,0.25,8),(8.9,0.12,12)]);add(t,s*np.exp(-x*1.5),g)
bell(4.62,1180,0.18);bell(5.1,1180,0.15);bell(5.55,1180,0.13)
# gong saat "Segera Tayang"
def gong(t,g,d=2.6):
    n=int(min(d,END-t)*SR);x=np.arange(n)/SR;f=92*(1+0.015*np.exp(-x*3))
    s=sum(a*np.sin(2*np.pi*np.cumsum(f*r)/SR)*np.exp(-x*k) for r,a,k in [(1,1,1.0),(2.02,0.5,1.6),(2.9,0.35,2.2),(4.1,0.2,3)])
    s+=bp(noise(n),200,2000)*np.exp(-x*25)*0.3;add(t,s,g)
pop(6.55,500,0.25);gong(6.75,0.55)
# akhir: pelan menghilang
out*=np.clip((END-tt)/0.5,0,1)
out=out/np.max(np.abs(out))*0.85
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
print('sfx siap')
