"""Rebuild the compact per-line envelopes after updating the original voices.
Run in the project root with Python 3, soundfile and numpy.
"""
from pathlib import Path
import json
import numpy as np
import soundfile as sf

tracks=json.loads(Path('app/tracks.json').read_text(encoding='utf-8'))
lessons=json.loads(Path('app/dialogues.ts').read_text(encoding='utf-8').split('lessons=',1)[1])
data={}
for lesson in lessons:
    for text,_ in lesson['lines']:
        key=tracks[text]
        wave,hz=sf.read(Path('public/de')/(key+'.mp3'),dtype='float32')
        sample=np.abs(wave)
        # 96 bins permit a responsive timeline without decoding audio in the browser.
        bins=np.array([np.sqrt(np.mean(v*v)) for v in np.array_split(sample,96)])
        peaks=np.sqrt(np.clip(bins/max(np.percentile(bins,98),0.001),0,1))
        values=[int(round(float(t)*100)) for t in peaks]
        assert max(values)>0 and len(wave)>hz*.2
        data[key]=[round(len(wave)*1000/hz),*values]
Path('app/peaks.json').write_text(json.dumps(data,separators=(',',':'))+'\n',encoding='utf-8')
print('Computed',len(data),'lines;',round(sum(v[0] for v in data.values())/1000,1),'s')
