export const toolCategories={
  daw:'DAWs & editors', synths:'Synthesizers', effects:'Effects', mastering:'Mastering',
  samples:'Sample libraries', code:'Audio programming', hardware:'Open hardware',
  measurement:'Acoustic measurement', dj:'DJ software', notation:'Music notation',
  live:'Live performance', visuals:'Visuals & VJ'
}
export const toolLicenses={
  open:'Open source', free:'Free edition', freemium:'Freemium',
  designs:'Open hardware plans', samples:'Free samples'
}
export const toolPlatforms={windows:'Windows',macos:'macOS',linux:'Linux',web:'Web',hardware:'Hardware'}
export const toolFormats={
  standalone:'Standalone', vst3:'VST3', vst2:'VST2', au:'AU', clap:'CLAP', lv2:'LV2', aax:'AAX',
  browser:'Browser', samples:'Audio files', plans:'Design files'
}
type ToolFormat=keyof typeof toolFormats
type Builds=Partial<Record<keyof typeof toolPlatforms,ToolFormat[]>>
interface Tool{
  id:string
  title:string
  creator:string
  category:keyof typeof toolCategories
  license:keyof typeof toolLicenses
  builds:Builds
  url:string
  note:string
  terms:string
}

const desktop:Builds={windows:['standalone'],macos:['standalone'],linux:['standalone']}
const browser:Builds={web:['browser']}
const samples:Builds={web:['samples']}
const plans:Builds={hardware:['plans']}
const plugins:Builds={windows:['vst3','vst2','aax'],macos:['vst3','vst2','au','aax']}
const multi:Builds={
  windows:['standalone','vst3','clap'],macos:['standalone','vst3','au','clap'],
  linux:['standalone','vst3','clap','lv2']
}

// Only list formats for the free edition. Host support for loading a plug-in
// is different from the host itself being available in that format.
export const freeTools:Tool[]=[
  {
    id:'tool-waveform',title:'Waveform Free',creator:'Tracktion',category:'daw',license:'freemium',builds:desktop,
    url:'https://www.tracktion.com/products/waveform-free',
    note:'Record a band across several tracks or sketch a beat in the MIDI step editor.',
    terms:'Choose Waveform Free. A separate Pro trial and paid expansions are available.'
  },
  {
    id:'tool-lmms',title:'LMMS',creator:'LMMS contributors',category:'daw',license:'open',builds:desktop,
    url:'https://github.com/LMMS/lmms',
    note:'Sequence drums and bass, draw melodies in the piano roll and arrange patterns into a track.',
    terms:'GPL software. Look under Releases for desktop packages.'
  },
  {
    id:'tool-audacity',title:'Audacity',creator:'Audacity Team',category:'daw',license:'open',builds:desktop,
    url:'https://www.audacityteam.org/',
    note:'Trim a field recording, repair a noisy take or cut individual hits from a long session.',
    terms:'The desktop editor works without a cloud subscription.'
  },
  {
    id:'tool-surge',title:'Surge XT',creator:'Surge Synth Team',category:'synths',license:'open',builds:multi,
    url:'https://surge-synth-team.org/surge-xt/downloads/',
    note:'Build a patch from two scenes. Try the same melody against two different oscillator and filter combinations.',
    terms:'Choose the stable build for your system. Windows CLAP requires the 64-bit release.'
  },
  {
    id:'tool-helm',title:'Helm',creator:'Matt Tytel',category:'synths',license:'open',
    builds:{windows:['standalone','vst3'],macos:['standalone','au','vst3'],linux:['standalone','lv2']},
    url:'https://tytel.org/helm/',
    note:'Watch modulation move through a subtractive synth as you shape a bass patch.',
    terms:'The synth is free. Contributions to the developer are optional.'
  },
  {
    id:'tool-airwindows',title:'Airwindows Consolidated',creator:'Airwindows & Paul Walker',category:'effects',license:'open',builds:multi,
    url:'https://github.com/baconpaul/airwin2rack/blob/main/doc/manualdaw.md',
    note:'Compare tape colour, saturation and unusual filters in a single plug-in with notes on each effect.',
    terms:'The developer’s guide links to the free releases and source.'
  },
  {
    id:'tool-nova',title:'TDR NOVA',creator:'Tokyo Dawn Labs',category:'effects',license:'free',
    builds:{...plugins,linux:['vst3','vst2']},
    url:'https://www.tokyodawn.net/tdr-nova/',
    note:'Tame a sharp vocal frequency with a dynamic EQ band that only works when needed.',
    terms:'The standard edition is free. The separate GE version costs extra.'
  },
  {
    id:'tool-youlean',title:'Youlean Loudness Meter',creator:'Youlean',category:'mastering',license:'freemium',
    builds:{windows:['standalone','vst3','vst2','aax'],macos:['standalone','vst3','vst2','au','aax']},
    url:'https://youlean.co/youlean-loudness-meter/',
    note:'Check integrated loudness in LUFS and watch true peaks while playing a finished mix.',
    terms:'Free metering with an optional Pro upgrade.'
  },
  {
    id:'tool-kotelnikov',title:'TDR Kotelnikov',creator:'Tokyo Dawn Labs',category:'mastering',license:'free',
    builds:plugins,
    url:'https://www.tokyodawn.net/tdr-kotelnikov/',
    note:'Listen for how much of a snare transient survives gentle compression across a stereo mix.',
    terms:'Choose Free Download on the standard edition page. GE is sold separately.'
  },
  {
    id:'tool-philharmonia',title:'Sound samples',creator:'Philharmonia Orchestra',category:'samples',license:'samples',builds:samples,
    url:'https://philharmonia.co.uk/resources/sound-samples/',
    note:'Compare orchestral articulations or build a percussion part from individual recorded hits.',
    terms:'The orchestra offers the recordings for making music. Check the source before redistributing files.'
  },
  {
    id:'tool-citizendj',title:'Citizen DJ',creator:'Library of Congress',category:'samples',license:'samples',
    builds:{web:['browser','samples']},
    url:'https://citizen-dj.labs.loc.gov/',
    note:'Remix archival recordings in a browser drum machine, then follow each clip to its original collection.',
    terms:'The library selects material for remixing. Read the rights notes for each collection.'
  },
  {
    id:'tool-freesound',title:'Freesound',creator:'Universitat Pompeu Fabra & contributors',category:'samples',license:'samples',builds:samples,
    url:'https://freesound.org/',
    note:'Look for a real location, a small mechanical noise or a single drum hit in a community archive.',
    terms:'A free account is required for downloads. Licences vary by file, including attribution and non-commercial terms.'
  },
  {
    id:'tool-faust',title:'Faust IDE',creator:'GRAME & Inria',category:'code',license:'free',builds:browser,
    url:'https://faustide.grame.fr/',
    note:'Write a DSP signal chain, try it in the browser and inspect the generated block diagram.',
    terms:'Free online compilation for research, teaching and artistic creation. Review the terms before sending code.'
  },
  {
    id:'tool-supercollider',title:'SuperCollider',creator:'SuperCollider community',category:'code',license:'open',builds:desktop,
    url:'https://supercollider.github.io/',
    note:'Design a synthesizer in code, then use patterns to change its pitch, timing and texture.',
    terms:'GPL software. Linux users can follow the source build instructions.'
  },
  {
    id:'tool-winterbloom',title:'Sol',creator:'Winterbloom',category:'hardware',license:'designs',builds:plans,
    url:'https://github.com/wntrblm/Sol',
    note:'Explore the hardware and CircuitPython firmware for a MIDI-to-CV Eurorack module.',
    terms:'CC BY-SA 4.0 designs and MIT code. Components cost extra.'
  },
  {
    id:'tool-mutable',title:'Eurorack design archive',creator:'Mutable Instruments',category:'hardware',license:'designs',builds:plans,
    url:'https://github.com/pichenettes/eurorack',
    note:'Browse original oscillator, filter and texture processor designs alongside their firmware.',
    terms:'CC BY-SA 3.0 hardware files. Check each firmware licence separately. Parts cost extra.'
  },
  {
    id:'tool-radiomusic',title:'Radio Music',creator:'Tom Whitwell · Music Thing Modular',category:'hardware',license:'designs',builds:plans,
    url:'https://github.com/TomWhitwell/RadioMusic',
    note:'Look inside a virtual radio module that tunes between banks of recordings on an SD card.',
    terms:'CC BY-SA design files. The physical kit and storage card are separate.'
  },
  {
    id:'tool-rew',title:'Room EQ Wizard',creator:'John Mulcahy',category:'measurement',license:'free',builds:desktop,
    url:'https://www.roomeqwizard.com/',
    note:'Measure how a room changes speaker response and compare subwoofer placements with REW.',
    terms:'Use the free desktop tools. Measurement microphones and optional Pro features cost extra.'
  },
  {
    id:'tool-osm',title:'Open Sound Meter',creator:'Open Sound Meter',category:'measurement',license:'open',builds:desktop,
    url:'https://opensoundmeter.com/en/download',
    note:'Compare a reference signal with a microphone feed to study phase and system alignment.',
    terms:'The desktop release uses GPL 3.0. Mobile editions have separate terms.'
  },
  {
    id:'tool-mixxx',title:'Mixxx',creator:'Mixxx developers',category:'dj',license:'open',builds:desktop,
    url:'https://mixxx.org/download/',
    note:'Prepare cue points and loops, practise a transition and build a set from local music files.',
    terms:'Free community software. Check the controller list before choosing hardware.'
  },
  {
    id:'tool-serato',title:'Serato DJ Lite',creator:'Serato',category:'dj',license:'freemium',
    builds:{windows:['standalone'],macos:['standalone']},
    url:'https://serato.com/dj/lite',
    note:'Try beatmatching in Practice Mode with a laptop before connecting a controller.',
    terms:'Lite is free. Pro tools and third-party streaming plans are separate.'
  },
  {
    id:'tool-musescore',title:'MuseScore Studio',creator:'MuseScore contributors',category:'notation',license:'open',builds:desktop,
    url:'https://musescore.org/en/download',
    note:'Enter a melody in staff notation and prepare a set of readable parts for rehearsal.',
    terms:'Free desktop notation software. The online sheet music service has its own plans.'
  },
  {
    id:'tool-lilypond',title:'LilyPond',creator:'LilyPond contributors',category:'notation',license:'open',builds:desktop,
    url:'https://lilypond.org/download.html',
    note:'Describe a score in a text file and typeset detailed sheet music for print.',
    terms:'GPL music engraving software. A text editor is enough to get started.'
  },
  {
    id:'tool-sonicpi',title:'Sonic Pi',creator:'Sam Aaron & contributors',category:'live',license:'open',
    builds:{...desktop,...browser},
    url:'https://sonic-pi.net/',
    note:'Play a looping drum part and change the code without interrupting the pulse.',
    terms:'The desktop and web editions are free. The DAW plug-in is a separate purchase.'
  },
  {
    id:'tool-strudel',title:'Strudel',creator:'Strudel community',category:'live',license:'open',builds:browser,
    url:'https://strudel.cc/workshop/getting-started/',
    note:'Start a live coding session in your browser and change rhythmic patterns as they play.',
    terms:'The interactive workshop is free. Check any sample licences separately.'
  },
  {
    id:'tool-hydra',title:'Hydra',creator:'Olivia Jack & contributors',category:'visuals',license:'open',builds:browser,
    url:'https://hydra.ojack.xyz/docs/',
    note:'Make live video feedback from oscillators, colour and movement with a browser video synthesizer.',
    terms:'The free documentation includes interactive code examples.'
  },
  {
    id:'tool-obs',title:'OBS Studio',creator:'OBS Project',category:'visuals',license:'open',builds:desktop,
    url:'https://obsproject.com/',
    note:'Switch between instrument cameras, screen captures and live visuals during a performance.',
    terms:'Free and open source for video recording and streaming.'
  }
]
