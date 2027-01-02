import numpy as np,onnxruntime as ort,subprocess
from scipy.io import wavfile
S='/tmp/claude-0/s/799467672445/scratchpad/'
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss','44','-i',S+'wmyt/ig.m4a','-ac','2','-ar','44100','-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).T
N,H,F,T=7680,1024,3072,256; w=np.hanning(N+1)[:N]; C=H*(T-1); tr=N//2; G=C-2*tr
o=ort.SessionOptions(); o.intra_op_num_threads=3; s=ort.InferenceSession('/tmp/audio-separator-models/UVR-MDX-NET-Voc_FT.onnx',o,providers=['CPUExecutionProvider']); print(s.get_inputs()[0].shape)
n=x.shape[1]; pad=G-n%G; m=np.concatenate([np.zeros((2,tr)),x,np.zeros((2,pad+tr))],1); out=[]
for i in range(0,n+pad,G):
    c=m[:,i:i+C]; c2=np.pad(c,((0,0),(tr,tr)),'reflect'); fr=np.stack([c2[:,k*H:k*H+N]*w for k in range(T)],1); Z=np.fft.rfft(fr)[:,:,:F].transpose(0,2,1)
    I=np.stack([Z[0].real,Z[0].imag,Z[1].real,Z[1].imag])[None].astype(np.float32); I[:,:,:3]=0
    R=s.run(None,{s.get_inputs()[0].name:I})[0][0]; z=np.zeros((2,N//2+1,T),complex); z[0,:F]=R[0]+1j*R[1]; z[1,:F]=R[2]+1j*R[3]
    f=np.fft.irfft(z.transpose(0,2,1),N)*w; y=np.zeros((2,C+N)); q=np.zeros(C+N)
    for k in range(T): y[:,k*H:k*H+N]+=f[:,k]; q[k*H:k*H+N]+=w*w
    y=(y/np.maximum(q,1e-6))[:,tr:tr+C]; out.append(y[:,tr:-tr])
v=np.concatenate(out,1)[:,:n]*1.021; ins=x-v
wavfile.write('voc.wav',44100,v.T.astype(np.float32)); wavfile.write('ins.wav',44100,ins.T.astype(np.float32)); print('rms',x.std(),v.std(),ins.std())
