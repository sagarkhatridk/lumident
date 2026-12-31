"""Trims Newsreader to the weight range and characters the site uses. Needs: pip install fonttools brotli"""
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

f = TTFont('node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2')
f = instancer.instantiateVariableFont(f, {'wght': (380, 450), 'opsz': (16, 72)})
opts = subset.Options()
opts.flavor = 'woff2'
opts.layout_features = ['kern', 'liga', 'mark', 'mkmk', 'ccmp', 'locl', 'lnum', 'tnum']
s = subset.Subsetter(opts)
s.populate(unicodes=[*range(0x20, 0x7F), *range(0xA0, 0x100), 0x2018, 0x2019, 0x201C, 0x201D, 0x2013, 0x2026])
s.subset(f)
f.flavor = 'woff2'
f.save('src/assets/newsreader-latin.woff2')
