# distress call for the opening (free edge-tts voice, our own words, radio filter); the crash cuts it off. usage: radio.py <workdir>
import asyncio, edge_tts, sys, json, subprocess, os
d=sys.argv[1]; T='Emergency signal. I may be the only survivor of Earth twenty-three.'
async def m():
    W=[]; f=open(d+'/radio_raw.mp3','wb')
    async for c in edge_tts.Communicate(T,'en-US-AndrewNeural',rate='+28%',boundary='WordBoundary').stream():
        if c['type']=='audio': f.write(c['data'])
        elif c['type']=='WordBoundary': W.append((round(c['offset']/1e7,3),round((c['offset']+c['duration'])/1e7,3),c['text']))
    f.close(); print(W)
asyncio.run(m())
