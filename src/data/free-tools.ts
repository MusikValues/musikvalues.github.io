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
const winMac:Builds={windows:['standalone'],macos:['standalone']}
const browser:Builds={web:['browser']}
const samples:Builds={web:['samples']}
const plans:Builds={hardware:['plans']}
const plugins:Builds={windows:['vst3','vst2','aax'],macos:['vst3','vst2','au','aax']}
const voxengo:Builds={windows:['vst3','vst2','aax'],macos:['vst3','au','aax']}
const multi:Builds={
  windows:['standalone','vst3','clap'],macos:['standalone','vst3','au','clap'],
  linux:['standalone','vst3','clap','lv2']
}
const chow:Builds={
  windows:['standalone','vst2','vst3','clap','aax'],macos:['standalone','vst2','vst3','au','clap','aax'],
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
    id:'tool-wavacity',title:'Wavacity',creator:'Wavacity contributors',category:'daw',license:'open',builds:browser,
    url:'https://wavacity.com/',
    note:'Open an audio file in a browser version of Audacity, cut a section and export a shorter clip.',
    terms:'GPL v2 browser editor. No installation required.'
  },
  {
    id:'tool-tenacity',title:'Tenacity',creator:'Tenacity contributors',category:'daw',license:'open',builds:desktop,
    url:'https://tenacityaudio.org/',
    note:'Record a second take over a guide track, line up the waveforms and edit the two tracks separately.',
    terms:'Community-developed multitrack recorder. Check the download page for packages or source builds.'
  },
  {
    id:'tool-learning-music',title:'Learning Music Playground',creator:'Ableton',category:'daw',license:'free',builds:browser,
    url:'https://learningmusic.ableton.com/the-playground',
    note:'Sequence drums, bass, chords and a melody in sync. Mute one part at a time to hear what each adds to a loop.',
    terms:'Free browser sequencer. Opening an exported Live Set requires Ableton Live.'
  },
  {
    id:'tool-learning-synths',title:'Learning Synths Playground',creator:'Ableton',category:'synths',license:'free',builds:browser,
    url:'https://learningsynths.ableton.com/en/playground',
    note:'Shape a sustained note with an envelope, then use an LFO to move the filter while the note plays.',
    terms:'Free interactive browser instrument. No software installation required.'
  },
  {
    id:'tool-dexed',title:'Dexed',creator:'Digital Suburban & contributors',category:'synths',license:'open',
    builds:{windows:['standalone','vst3','clap'],macos:['standalone','vst3','au','clap'],linux:['standalone','vst3','clap']},
    url:'https://asb2m10.github.io/dexed/',
    note:'Explore six-operator FM synthesis or use the cartridge manager to exchange SysEx patches with a Yamaha DX7.',
    terms:'Free GPLv3 instrument. Download the build for your platform from the project releases.'
  },
  {
    id:'tool-cardinal',title:'Cardinal',creator:'DISTRHO',category:'synths',license:'open',
    builds:{...multi,web:['browser']},
    url:'https://github.com/DISTRHO/Cardinal',
    note:'Patch a virtual modular rack inside a DAW or try the web version. Send a sequencer to several oscillators and vary their tuning.',
    terms:'Open source with a fixed set of bundled modules. External Rack modules cannot be added.'
  },
  {
    id:'tool-sfizz',title:'sfizz',creator:'SFZTools',category:'synths',license:'open',
    builds:{windows:['vst3'],macos:['vst3','au'],linux:['vst3','lv2']},
    url:'https://sfztools.github.io/sfizz/',
    note:'Load a sample library in SFZ format and play its mapped notes and velocity layers from a MIDI keyboard.',
    terms:'Open-source sampler. Each instrument library has its own sample licence.'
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
    id:'tool-odin',title:'Odin 2',creator:'TheWaveWarden',category:'synths',license:'open',
    builds:{windows:['vst3','clap'],macos:['vst3','au','clap'],linux:['vst3','lv2','clap']},
    url:'https://thewavewarden.com/odin2',
    note:'Draw an oscillator waveform and compare the same bass line through several analogue filter models.',
    terms:'Free, open-source instrument. Choose the installer for the plug-in format your host supports.'
  },
  {
    id:'tool-vcv-rack',title:'VCV Rack 2 Free',creator:'VCV',category:'synths',license:'open',builds:desktop,
    url:'https://vcvrack.com/Rack',
    note:'Patch a virtual modular synthesizer with cables and hear what changes when a sequencer controls a filter.',
    terms:'The free standalone app includes access to free modules. Hosting Rack as a DAW plug-in requires Pro.'
  },
  {
    id:'tool-byod',title:'Build-Your-Own-Distortion',creator:'Chowdhury DSP',category:'effects',license:'open',builds:chow,
    url:'https://github.com/Chowdhury-DSP/BYOD',
    note:'Connect guitar effects in BYOD to build a custom pedal chain. Compare a filter before and after the distortion stage.',
    terms:'The open-source desktop version includes a standalone app and plug-ins.'
  },
  {
    id:'tool-chow-tape',title:'Chow Tape Model',creator:'Chowdhury DSP',category:'effects',license:'open',builds:chow,
    url:'https://chowdsp.com/products.html',
    note:'Run a drum loop through a reel-to-reel tape model. Compare saturation with the pitch movement from wow and flutter.',
    terms:'Choose Chow Tape Model on the developer’s product page for the free GPLv3 desktop release.'
  },
  {
    id:'tool-wolf-shaper',title:'Wolf Shaper',creator:'Wolf Plugins',category:'effects',license:'open',
    builds:{windows:['vst2','vst3','clap'],macos:['vst2','vst3','clap'],linux:['vst2','vst3','clap','lv2']},
    url:'https://wolf-plugins.github.io/wolf-shaper/',
    note:'Draw a waveshaping curve to distort a bass line and compare the harmonics at different oversampling settings.',
    terms:'Free GPLv3 effect. Choose a plug-in format your host supports.'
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
    id:'tool-tempo-delay',title:'Tempo Delay',creator:'Voxengo',category:'effects',license:'free',builds:voxengo,
    url:'https://www.voxengo.com/product/tempodelay/',
    note:'Set echoes to the track tempo, then shape the left and right repeats with separate filters and tremolo.',
    terms:'Free desktop plug-in. Load it in a compatible audio host.'
  },
  {
    id:'tool-msed',title:'MSED',creator:'Voxengo',category:'effects',license:'free',builds:voxengo,
    url:'https://www.voxengo.com/product/msed/',
    note:'Split stereo into mid and side signals, adjust the balance and decode the result back to stereo.',
    terms:'The free encoder and decoder run as a plug-in inside a host.'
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
    id:'tool-span',title:'SPAN',creator:'Voxengo',category:'mastering',license:'free',builds:voxengo,
    url:'https://www.voxengo.com/product/span/',
    note:'Watch the real-time frequency spectrum as a track moves from a sparse intro to the loudest section.',
    terms:'Choose the free SPAN download. SPAN Plus is a separate paid product.'
  },
  {
    id:'tool-correlometer',title:'Correlometer',creator:'Voxengo',category:'mastering',license:'free',builds:voxengo,
    url:'https://www.voxengo.com/product/correlometer/',
    note:'Check stereo correlation by frequency band to find bass or percussion that may disappear in mono.',
    terms:'Free multiband meter for compatible plug-in hosts.'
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
    id:'tool-vcsl',title:'Versilian Community Sample Library',creator:'Versilian Studios',category:'samples',license:'samples',builds:samples,
    url:'https://github.com/sgossner/VCSL',
    note:'Pick individual instrument samples from the collection and map a set of notes across a sampler keyboard.',
    terms:'CC0 sample collection. The repository includes the licence and instructions for keeping a local copy updated.'
  },
  {
    id:'tool-vsco',title:'VSCO 2 Community Edition',creator:'Versilian Studios',category:'samples',license:'samples',builds:samples,
    url:'https://versilian-studios.com/vsco-community/',
    note:'Try an orchestral arrangement with the SFZ instruments or make a custom percussion kit from the raw WAV files.',
    terms:'The original Community Edition recordings are CC0. Check the requirements of any third-party player.'
  },
  {
    id:'tool-iowa',title:'Musical Instrument Samples',creator:'Lawrence Fritts · University of Iowa',category:'samples',license:'samples',builds:samples,
    url:'https://theremin.music.uiowa.edu/MIS.html',
    note:'Compare the tone of different woodwinds on the same note or listen for changes across the range of one instrument.',
    terms:'The university makes these recordings available for unrestricted use in projects.'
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
    id:'tool-pure-data',title:'Pure Data',creator:'Miller Puckette & contributors',category:'code',license:'open',builds:desktop,
    url:'https://github.com/pure-data/pure-data',
    note:'Connect objects in a visual patch to turn incoming MIDI notes into sound or process a microphone signal.',
    terms:'The Pd repository links to free desktop downloads and includes build instructions for Linux.'
  },
  {
    id:'tool-chuck',title:'ChucK',creator:'Ge Wang & contributors',category:'code',license:'open',builds:{...desktop,...browser},
    url:'https://chuck.stanford.edu/',
    note:'Program two independent rhythms, change one while the other plays and listen to how the timing shifts.',
    terms:'Choose a desktop release or run the WebChucK IDE in your browser.'
  },
  {
    id:'tool-csound',title:'Csound',creator:'Csound developers',category:'code',license:'open',builds:{...desktop,...browser},
    url:'https://csound.com/download.html',
    note:'Define an instrument in an orchestra file and trigger it from a score with different pitches and durations.',
    terms:'The synthesis engine uses LGPL 2.1. The download page also links to the online editor.'
  },
  {
    id:'tool-tonejs',title:'Tone.js',creator:'Tone.js contributors',category:'code',license:'open',builds:browser,
    url:'https://tonejs.github.io/',
    note:'Build a step sequencer in JavaScript and schedule notes against a shared clock with the Web Audio API.',
    terms:'MIT-licensed library for browser projects. The examples include runnable code.'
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
    id:'tool-turing-machine',title:'Turing Machine Mk 2',creator:'Tom Whitwell · Music Thing Modular',category:'hardware',license:'designs',builds:plans,
    url:'https://github.com/TomWhitwell/TuringMachine',
    note:'Trace the clock and noise circuits of a looping random sequencer through its schematic and board layouts.',
    terms:'CC BY-SA design files for the main module. Components and expansion boards are separate.'
  },
  {
    id:'tool-ambika',title:'Ambika',creator:'Mutable Instruments',category:'hardware',license:'designs',builds:plans,
    url:'https://github.com/pichenettes/ambika',
    note:'Explore how a six-voice hybrid synthesizer divides its circuitry between the main board and individual voice cards.',
    terms:'Archived CC BY-SA 3.0 schematics and PCB layouts. The firmware uses GPL 3.0. Parts cost extra.'
  },
  {
    id:'tool-shruthi',title:'Shruthi-1',creator:'Mutable Instruments',category:'hardware',license:'designs',builds:plans,
    url:'https://github.com/pichenettes/shruthi-1',
    note:'Compare filter board designs for a hybrid monosynth and follow the signal from the oscillator to the output.',
    terms:'Most designs use CC BY-SA 3.0. Some discontinued filter boards use CC BY-NC-SA 3.0. Parts cost extra.'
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
    id:'tool-friture',title:'Friture',creator:'Friture contributors',category:'measurement',license:'open',builds:desktop,
    url:'https://friture.org/',
    note:'Watch a microphone feed on a rolling spectrogram or inspect a sustained note with the pitch tracker.',
    terms:'Free software with a built-in signal generator. Microphones and interfaces are separate.'
  },
  {
    id:'tool-arta',title:'ARTA',creator:'Ivo Mateljan',category:'measurement',license:'free',builds:{windows:['standalone']},
    url:'https://www.artalabs.hr/download.htm',
    note:'Measure a speaker’s impulse response and examine how energy at different frequencies decays over time.',
    terms:'Version 1.9.8 is freeware for Windows. The publisher includes manuals for ARTA, STEPS and LIMP.'
  },
  {
    id:'tool-mixxx',title:'Mixxx',creator:'Mixxx developers',category:'dj',license:'open',builds:desktop,
    url:'https://mixxx.org/download/',
    note:'Prepare cue points and loops, practise a transition and build a set from local music files.',
    terms:'Free community software. Check the controller list before choosing hardware.'
  },
  {
    id:'tool-serato',title:'Serato DJ Lite',creator:'Serato',category:'dj',license:'freemium',builds:winMac,
    url:'https://serato.com/dj/lite',
    note:'Try beatmatching in Practice Mode with a laptop before connecting a controller.',
    terms:'Lite is free. Pro tools and third-party streaming plans are separate.'
  },
  {
    id:'tool-virtualdj',title:'VirtualDJ',creator:'Atomix Productions',category:'dj',license:'freemium',builds:winMac,
    url:'https://www.virtualdj.com/download/',
    note:'Practise cueing and blending two tracks at home from your laptop.',
    terms:'Free for non-professional use without DJ controllers or mixers. Professional use and DJ hardware require licensing.'
  },
  {
    id:'tool-djuced',title:'DJUCED',creator:'Hercules',category:'dj',license:'freemium',builds:winMac,
    url:'https://www.djuced.com/downloaddjuced/',
    note:'Rehearse a transition with the mouse and keyboard, then check which controllers work with your setup.',
    terms:'Mouse and keyboard mixing is free. The optional DJUCED PRO trial is separate.'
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
    id:'tool-denemo',title:'Denemo',creator:'Denemo developers',category:'notation',license:'open',builds:desktop,
    url:'https://www.denemo.org/',
    note:'Enter notes from a computer or MIDI keyboard and prepare a typeset score with LilyPond.',
    terms:'GPL notation editor. Follow the project’s installation instructions for your system.'
  },
  {
    id:'tool-frescobaldi',title:'Frescobaldi',creator:'Frescobaldi contributors',category:'notation',license:'open',builds:desktop,
    url:'https://www.frescobaldi.org/',
    note:'Edit LilyPond source alongside a preview of the score and jump from a printed note to its code.',
    terms:'Free GPL editor. A LilyPond installation is needed for engraving.'
  },
  {
    id:'tool-abcjs',title:'abcjs',creator:'abcjs contributors',category:'notation',license:'open',builds:browser,
    url:'https://www.abcjs.net/',
    note:'Turn a folk tune written in ABC notation into staff notation on a web page using JavaScript.',
    terms:'MIT-licensed library with online examples for web developers.'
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
    id:'tool-giada',title:'Giada',creator:'monocasual laboratories',category:'live',license:'open',builds:desktop,
    url:'https://www.giadamusic.com/',
    note:'Build a live set by layering audio loops and MIDI events, then trigger one-shot samples from a keyboard.',
    terms:'GPL standalone loop machine. External instruments and effects have their own licences.'
  },
  {
    id:'tool-bespoke',title:'Bespoke Synth',creator:'Bespoke Synth contributors',category:'live',license:'open',builds:desktop,
    url:'https://www.bespokesynth.com/',
    note:'Connect sequencers, instruments and effects in a modular workspace and control a live patch over MIDI.',
    terms:'GPL v3 software. The free and paid downloads contain the same features.'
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
  },
  {
    id:'tool-processing',title:'Processing',creator:'Processing Foundation',category:'visuals',license:'open',builds:desktop,
    url:'https://processing.org/download',
    note:'Code a looping animation for a projection and adjust its colour, speed and geometry during rehearsal.',
    terms:'Open-source desktop environment. The project offers optional donations.'
  },
  {
    id:'tool-p5js',title:'p5.js',creator:'Processing Foundation & contributors',category:'visuals',license:'open',builds:browser,
    url:'https://p5js.org/',
    note:'Sketch a visual rhythm with JavaScript in the web editor and change the pattern with keyboard input.',
    terms:'Free library and web editor. Check the rights to images and audio you import.'
  },
  {
    id:'tool-touchdesigner',title:'TouchDesigner Non-Commercial',creator:'Derivative',category:'visuals',license:'free',builds:winMac,
    url:'https://derivative.ca/UserGuide/TouchDesigner_Non-Commercial',
    note:'Connect video generators and audio analysis in a node graph to make visuals respond to a beat.',
    terms:'Only for uncompensated, non-commercial work. The standard image resolution limit is 1280 × 1280.'
  }
]
