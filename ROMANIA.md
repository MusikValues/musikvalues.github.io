# Romania · catalog work queue

Run `pnpm tasks:romania` after a data merge. The report reads local snapshots. It does not contact the platforms or start agents. See [the contributor guide](AGENTS.md) for ownership.

## Integration and verification

- 18784 dated recordings, 170 styles and 129 tekno artists and collaborators.
- 0 repeated URLs, 0 repeated artist and title keys, 0 rows missing required data.
- 4806 of 4812 releases checked on 308 matched Bandcamp artist pages. A checked release can have missing, private or uncredited tracks.
- 42 of 42 shared pages reviewed separately, covering 1856 releases. Unchecked profiles: 0. Profiles without an artist credit or crew entry: 0.

Across all services the directory contains 18967 distinct playback links. Of 15311 artist discography links, 14776 appear directly and 535 match an existing version by credit and title. 0 have no matching recording.

## Scene research

Use one owner for each active scene. A single credit flags a starting point for research. Some artists have only released one track. Guest credits may refer to artists outside Romania.

| Scene | Artist credits | Styles | Recordings | With one credit | Bandcamp profiles | Releases checked | Need track review |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Free tekno, hardcore & sound systems](http://127.0.0.1:4386/romania/?scene=tekno#recordings) | 129 | 17 | 1769 | 53 | 18 | 373 / 373 | 0 |
| [Romanian minimal & house](http://127.0.0.1:4386/romania/?scene=minimal#recordings) | 423 | 6 | 3436 | 170 | 38 | 1095 / 1095 | 1 |
| [Techno](http://127.0.0.1:4386/romania/?scene=techno#recordings) | 68 | 6 | 1478 | 29 | 20 | 616 / 616 | 2 |
| [Drum & bass, dubstep, jungle & breaks](http://127.0.0.1:4386/romania/?scene=bass#recordings) | 144 | 13 | 1734 | 64 | 24 | 539 / 539 | 5 |
| [Trance & psytrance](http://127.0.0.1:4386/romania/?scene=psy#recordings) | 38 | 11 | 801 | 22 | 6 | 212 / 212 | 0 |
| [Ambient & experimental](http://127.0.0.1:4386/romania/?scene=experimental#recordings) | 176 | 19 | 2128 | 80 | 18 | 393 / 398 | 12 |
| [Hip-hop](http://127.0.0.1:4386/romania/?scene=hip-hop#recordings) | 142 | 17 | 2475 | 68 | 30 | 438 / 438 | 0 |
| [Dub & reggae](http://127.0.0.1:4386/romania/?scene=dub#recordings) | 100 | 5 | 419 | 48 | 7 | 134 / 134 | 0 |
| [Punk & hardcore](http://127.0.0.1:4386/romania/?scene=punk#recordings) | 39 | 12 | 545 | 8 | 21 | 106 / 106 | 0 |
| [Metal](http://127.0.0.1:4386/romania/?scene=heavy#recordings) | 73 | 28 | 1188 | 20 | 51 | 349 / 349 | 0 |
| [Independent rock & pop](http://127.0.0.1:4386/romania/?scene=indie#recordings) | 80 | 27 | 1268 | 22 | 42 | 336 / 336 | 0 |
| [Jazz & improvisation](http://127.0.0.1:4386/romania/?scene=jazz#recordings) | 39 | 10 | 576 | 3 | 15 | 66 / 66 | 0 |
| [Folk, lăutărească & manele](http://127.0.0.1:4386/romania/?scene=roots#recordings) | 70 | 10 | 967 | 30 | 18 | 149 / 150 | 0 |

## SoundCloud and artist identity review

Check whether [Golemtek](https://soundcloud.com/golemtek200) and [GolemTek_23](https://soundcloud.com/user-950830226) are the same act before merging their credits. Their public handles and releases differ.

Every reviewed profile has a matching artist credit or crew entry.

## Bandcamp backfill

Run `pnpm archive:romania` for the next batch. Artist pages with a different label or project name require a separate identity check. Prefer the artist’s own release information.

### Ambient & experimental · 5 releases pending

- [Alba Ecstasy](https://albaecstasy.bandcamp.com/music) · 5 of 154 releases pending

### Folk, lăutărească & manele · 1 releases pending

- [Corina Sîrghi](https://corinasirghi.bandcamp.com/music) · 1 of 1 releases pending


## Shared labels and projects

3258 reviewed links correspond to 3039 versions, including overlaps with artist catalogs. 0 of these versions are missing from the timeline.

Check the supporting sources for [label identities](src/data/romania-label-identities.json), [minimal and house](src/data/romania-label-minimal.json), [bass music](src/data/romania-label-bass.json), [regional projects](src/data/romania-label-regional.json) and [other artists](src/data/romania-label-artists.json).

Counts refer to track positions on checked releases. The selected positions include earlier picks and repeat appearances. The public timeline combines matching versions. Other positions include guest acts, unverified local connections and non-musical entries.

| Account | Releases checked | Playable positions | Selected | No stream | Future releases | Credit evidence |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| [HYPERWAVES](https://hyperwaves.bandcamp.com/music) | 6 / 6 | 49 | 1 | 0 | 0 | [Source](https://trolltekk.bandcamp.com/) · The Bucharest producer from SleepNot! appears on Hyperwaves’ first compilation. Check the credited act on each cut. |
| [Violent Cases Records](https://violentcases.bandcamp.com/music) | 58 / 58 | 203 | 22 | 0 | 0 | [Source](https://violentcases.bandcamp.com/music) · The label issued Romanian tekno originals and remixes alongside other artists. The Lil Nahūatl collaboration is credited separately from the solo projects. |
| [303BreakStreet](https://303breakst.bandcamp.com/music) | 19 / 19 | 238 | 1 | 0 | 0 | [Source](https://303breakst.bandcamp.com/album/303bsdigi06-303-day-2022) · The Romanian producer contributed to 303 Day 2022. The compilation also features producers from other countries. |
| [Tangent](https://tangentro.bandcamp.com/music) | 34 / 34 | 83 | 83 | 0 | 0 | [Source](https://tangentro.bandcamp.com/) · The Iași producer shares Maxima with Felix and lists the 3CA1 Farewell EP in the same catalogue. Keep original acts and edit credits separate. |
| [Motanu Mortalu](https://motanumortalu.bandcamp.com/music) | 2 / 2 | 15 | 15 | 0 | 0 | [Source](https://motanumortalu.bandcamp.com/album/motanu-mortalu-the-spectators-ce-zice-n-za) · The Timișoara MC credits The Spectators on Ce zice în zaț. The band shares the release credit. |
| [MIU](https://miusounds.bandcamp.com/music) | 5 / 5 | 5 | 5 | 0 | 0 | [Source](https://miusounds.bandcamp.com/) · Cluj producer MIU releases original house tracks here and remixed Blanilla’s Feeling You. |
| [Freenetik Party](https://freenetik-party.bandcamp.com/music) | 5 / 5 | 48 | 46 | 0 | 0 | [Source](https://loudnoiz.bandcamp.com/album/future-history) · The series features Romanian drum and bass producers including Elarith from Timișoara. XHL also appears in a joint credit. |
| [Asphalt Tango Records](https://asphalttango.bandcamp.com/music) | 15 / 15 | 205 | 52 | 0 | 0 | [Source](https://asphalttango.bandcamp.com/track/melodia-lui-sile) · The series documents Romanian lăutari alongside other Balkan artists. An album sampler does not establish a separate link for each song. |
| [Cronomonium Records](https://cronomoniumrecords.bandcamp.com/music) | 1 / 1 | 1 | 1 | 0 | 0 | [Source](https://www.goabase.net/fr/link/detail/?nID=21994) · Sibiu-born Sethryus shares Life On Other Planets with Apophis. Cronomonium Records is the publisher. |
| [Adi Stoenescu](https://adistoenescu.bandcamp.com/music) | 3 / 3 | 26 | 26 | 0 | 0 | [Source](https://adistoenescu.bandcamp.com/) · The Bucharest-born pianist lists his trio, the Adi Stoenescu Group and KRiSPER as separate projects. |
| [Dirty Beats Music](https://dirtybeatsmusic.bandcamp.com/music) | 22 / 22 | 115 | 26 | 0 | 0 | [Source](https://dirtybeatsmusic.bandcamp.com/) · Cluj label Dirty Beats Music publishes dub and dubstep by artists including Blazid and Bucharest producer Alienmade. Keep the individual compilation credits. |
| [Alone at Parties](https://aloneatparties.bandcamp.com/music) | 8 / 8 | 19 | 19 | 0 | 0 | [Source](https://aloneatparties.bandcamp.com/) · The Cluj act records with Adame Wolf on Another Car and Desi Latinova on Petals. |
| [Unreleased Goa Records](https://unreleasedgoarecords.bandcamp.com/music) | 74 / 74 | 815 | 25 | 0 | 0 | [Source](https://unreleasedgoarecords.bandcamp.com/album/rebirth) · The label’s Rebirth notes identify Sneila as a Romanian Goa trance producer and co-founder of TMBASE. |
| [Ruffinaments](https://ruffinaments.bandcamp.com/music) | 36 / 36 | 64 | 39 | 0 | 0 | [Source](https://ruffinaments.bandcamp.com/) · The Cluj label lists MIU on Mooven and Blanilla on original tracks and collaborations with Laura Orian. |
| [Liqüid Series](https://liquidseries.bandcamp.com/music) | 9 / 9 | 22 | 21 | 0 | 0 | [Source](https://www.drumandbass.ro/liquid-series-noul-proiect-de-liquid-drumbass-din-romania/) · Detour founded the Romanian drum and bass project. The Winter Soul EP credits five producers individually. |
| [Dancehall Tradition Records](https://dancehalltradition.bandcamp.com/music) | 9 / 9 | 20 | 13 | 0 | 0 | [Source](https://dancehalltradition.bandcamp.com/) · The Bucharest label credits Injektah on dub versions. The vocal sides can have different performers. |
| [OVNI Records](https://ovnirecords.bandcamp.com/music) | 65 / 65 | 398 | 7 | 55 | 0 | [Source](https://ovnirecords.bandcamp.com/album/everglade) · OVNI introduces A.U.M. as a Romanian producer in the notes to Everglade. |
| [Tzinah Records](https://tzinahrecords.bandcamp.com/music) | 262 / 262 | 1763 | 815 | 0 | 0 | [Source](https://tzinahrecords.info/primarie-tzinah-podcast-march-2023/) · The label’s founder Dan Primaru records as Primărie. Tzinah also publishes Romanian artists such as Andu Simion and international guests. |
| [Amphia Records](https://amphiarecords.bandcamp.com/music) | 28 / 28 | 103 | 76 | 0 | 0 | [Source](https://contemporan.eu/artist-amorf.html) · Cristi Cons and Vlad Caia perform as SIT. Their project Amorf also credits pianist Mischa Blanos. |
| [Playedby.wav](https://playedbywav.bandcamp.com/music) | 163 / 163 | 718 | 392 | 0 | 0 | [Source](https://playedbywav.bandcamp.com/album/voices-of-giving-2-half-bloom) · The Bucharest imprint combines artist EPs with compilations. Keep the local credits on Voices of Giving separate from its international contributions. |
| [Zebra Rec.](https://zebrarec.bandcamp.com/music) | 167 / 167 | 695 | 301 | 0 | 3 | [Source](https://zebrarec.bandcamp.com/) · The Bacău label curates the Telurian collections. Artist and guest credits appear under individual track titles. |
| [de dormitor](https://de-dormitor.bandcamp.com/music) | 8 / 8 | 25 | 14 | 0 | 0 | [Source](https://de-dormitor.bandcamp.com/) · The Ploiești label credits Suciu on DDN-005. Other numbered records have different lead artists. |
| [Kåli Raiz](https://kaliraiz.bandcamp.com/music) | 7 / 7 | 18 | 17 | 0 | 0 | [Source](https://kaliraiz.bandcamp.com/album/i-feel-love-ep) · The Romanian artist appears as Kåli Raiz on the profile and Kali Raiz with DJ STP on the I Feel Love EP. |
| [Dragutesku • DRG Series/Limited](https://dragutesku.bandcamp.com/music) | 95 / 95 | 241 | 52 | 0 | 0 | [Source](https://dragutesku.bandcamp.com/) · The Bucharest artist shares this page with DRG Series. Individual releases and remixes have separate credits. |
| [Glitchtrip](https://gltchtrp.bandcamp.com/music) | 10 / 10 | 78 | 78 | 0 | 0 | [Source](https://gltchtrp.bandcamp.com/) · The Romanian breakcore producer lists solo work and a collaboration with Barba Mutante. |
| [CRL Studios](https://crlstudios.bandcamp.com/music) | 235 / 235 | 1069 | 5 | 25 | 0 | [Source](https://crlstudios.bandcamp.com/album/exoskeleton-removal-machine) · Bucharest producer Sorin Paun records as Randomform and Separation Device. The latter is a distinct breakcore project. |
| [Exploit](https://iamexploit.bandcamp.com/music) | 8 / 8 | 8 | 8 | 0 | 0 | [Source](https://iamexploit.bandcamp.com/) · The Romanian producer credits Ayer, Typedef and Optix on joint releases. Exploit also remixed Bring Me The Horizon. |
| [Dubstep Romania](https://dubstepromania.bandcamp.com/music) | 3 / 3 | 3 | 3 | 0 | 0 | [Source](https://dubstepromania.bandcamp.com/track/phase) · This Romanian bass music platform features Frantic and Reghin producer Krayen. |
| [OWLRIPPER RECORDINGS](https://owlripperrecordings.bandcamp.com/music) | 181 / 181 | 2748 | 2 | 0 | 0 | [Source](https://owlripperrecordings.bandcamp.com/track/grune-maar-whispers-in-the-dark) · The Shadowlands compilations identify Grune Maar and Somngreu with Romania. The individual track pages identify each contributor. |
| [New Romanian Weird](https://newromanianweird.bandcamp.com/music) | 43 / 43 | 280 | 280 | 0 | 0 | [Source](https://newromanianweird.bandcamp.com/) · The Bucharest platform documents artists active in Romanian experimental music and sound art. Its catalogue establishes a scene connection for these projects, independent of nationality. |
| [Dreamtime Recordings](https://dreamtimerec.bandcamp.com/music) | 1 / 1 | 35 | 9 | 0 | 0 | [Source](https://dreamtimerec.bandcamp.com/album/transylvania-calling-2019-soundtrack) · The Transylvania Calling soundtrack credits Romanian producers alongside international guests. The label appears in the artist field on many tracks, with individual credits in their titles. |
| [Linia 1](https://linia1.bandcamp.com/music) | 83 / 83 | 157 | 151 | 0 | 0 | [Source](https://linia1.bandcamp.com/) · The Bucharest label features Formația Aburiții both on their own and with NANY. Other releases cover a range of styles. |
| [Zmoalăcazan](https://zmoalacazan.bandcamp.com/music) | 24 / 24 | 328 | 328 | 0 | 0 | [Source](https://blacksheepsound.ro/album-zmoalacazan-ferma-vedetelor/) · The Bucharest rapper produces as Ion Cadav and appears alongside Scârbă as Antigona. Keep collaborations under their release credits. |
| [CTM](https://ctm-official.bandcamp.com/music) | 15 / 15 | 22 | 22 | 0 | 0 | [Source](https://ctm-official.bandcamp.com/) · The Oradea hip-hop catalogue includes CTM releases, individual ShortyG and Limbaj tracks, and a ShortyG collaboration with J. Bac. |
| [Upceak](https://upceakmusic.bandcamp.com/music) | 48 / 48 | 48 | 47 | 0 | 0 | [Source](https://upceakmusic.bandcamp.com/) · The Romanian MC shares credits with Clano, Gyn R., Arya and others. Some releases put the guest first. |
| [Lucian Ban](https://lucianban.bandcamp.com/music) | 13 / 13 | 121 | 121 | 0 | 0 | [Source](https://www.lucianban.com/bio/) · The Transylvanian pianist’s projects include Elevation and recordings with John Surman and Mat Maneri. Keep their guest credits. |
| [Maria Raducanu](https://mariaraducanu.bandcamp.com/music) | 2 / 2 | 26 | 26 | 0 | 0 | [Source](https://mariaraducanu.bandcamp.com/) · The Bucharest singer’s catalogue includes her work with bassist Jan Roder on Cântece din Răsărit. |
| [Maramuresul](https://maramuresul.bandcamp.com/music) | 14 / 14 | 14 | 12 | 0 | 0 | [Source](https://maramuresul.bandcamp.com/) · The Borșa catalogue documents Maramureș singers and traditional ensembles. Several artist credits use unaccented spellings. |
| [Soundalize it! Records](https://soundalizeit.bandcamp.com/music) | 36 / 36 | 79 | 59 | 0 | 0 | [Source](https://soundalizeit.bandcamp.com/) · The independent Timișoara reggae label releases tracks by General Trix, Megga Dillah and Syan Lion as well as collaborations with visiting artists. |
| [E.M.I.L.](https://emiltrupa.bandcamp.com/music) | 4 / 4 | 48 | 48 | 0 | 0 | [Source](https://emiltrupa.bandcamp.com/music) · The Bucharest pop-punk band credits guests including Satoshi and Ell individually on MELANCoOlic. |
| [Rock pe pâine](https://rockpepaine.bandcamp.com/music) | 8 / 8 | 45 | 45 | 0 | 0 | [Source](https://rockpepaine.bandcamp.com/music) · The Romanian rock collective documents live jams including Plata O Plomo’s performance at MA Hub in Oradea. |
| [Slowly We Rot Magazine](https://slowlywerotzine.bandcamp.com/music) | 27 / 27 | 481 | 9 | 0 | 0 | [Source](https://slowlywerotzine.bandcamp.com/track/global-annihilation) · The magazine’s metal compilations feature international bands alongside Romanian artists such as Decease from Cluj. Check each contributor independently. |

### Pages without public streams and future releases

- [OVNI Records · no playable tracks](https://ovnirecords.bandcamp.com/album/raggahitech-04)
- [OVNI Records · no playable tracks](https://ovnirecords.bandcamp.com/album/psychedelic-movies-01)
- [OVNI Records · no playable tracks](https://ovnirecords.bandcamp.com/album/ovni-records-10th-anniversary)
- [OVNI Records · no playable tracks](https://ovnirecords.bandcamp.com/album/raggahitech-vol-3)
- [OVNI Records · no playable tracks](https://ovnirecords.bandcamp.com/album/raggahitech-vol-2)
- [OVNI Records · no playable tracks](https://ovnirecords.bandcamp.com/album/neokontrol-friends)
- [Zebra Rec. · future date](https://zebrarec.bandcamp.com/album/telurian-3-excerpts-from-the-annual-electrons-dance-party)
- [Zebra Rec. · future date](https://zebrarec.bandcamp.com/album/telurian-2-the-new-sound-of-minimal)
- [Zebra Rec. · future date](https://zebrarec.bandcamp.com/album/telurian-the-rominimal-experience)
- [CRL Studios · no playable tracks](https://crlstudios.bandcamp.com/album/1nitial-li3z)
- [CRL Studios · no playable tracks](https://crlstudios.bandcamp.com/album/noisy-bitches-ep)
- [CRL Studios · no playable tracks](https://crlstudios.bandcamp.com/album/migration-single)
- [CRL Studios · no playable tracks](https://crlstudios.bandcamp.com/album/travelling-single)
- [OWLRIPPER RECORDINGS · no playable tracks](https://owlripperrecordings.bandcamp.com/album/2026)
- [OWLRIPPER RECORDINGS · no playable tracks](https://owlripperrecordings.bandcamp.com/album/2025)
- [OWLRIPPER RECORDINGS · no playable tracks](https://owlripperrecordings.bandcamp.com/album/-)
- [OWLRIPPER RECORDINGS · no playable tracks](https://owlripperrecordings.bandcamp.com/album/--3)
- [OWLRIPPER RECORDINGS · no playable tracks](https://owlripperrecordings.bandcamp.com/album/--4)
- [OWLRIPPER RECORDINGS · no playable tracks](https://owlripperrecordings.bandcamp.com/album/subs-open-faq-who-keep-going)
- [OWLRIPPER RECORDINGS · no playable tracks](https://owlripperrecordings.bandcamp.com/album/x)

See the [track credits](src/data/romania-shared.json), [production credits](src/data/romania-label-production.json) and [original tekno selection](src/data/romania-labels.json).

## Tekno release checks

- Pneumatix · [Download Free Tracks](https://pneumatix.bandcamp.com/album/download-free-tracks) · The track page credits “H3F - Ibuprofen 102” to Pneumatix. All 58 album tracks have playback links. [Credits](https://pneumatix.bandcamp.com/track/h3f-ibuprofen-102)
- As'teka Nahuatl · [Experimente Mentale](https://asteka-nahuatl.bandcamp.com/album/shm-experimente-mentale-lp-smr01-spilt-minds-records) · SHMИ is an alias of As'teka Nahuatl. The ten tracks use the 2020 Systolic Label release date and link to the artist’s 2023 reissue. [Credits](https://ra.co/dj/astekanahuatl)
- Lilū · [Ingnoth EP](https://lilumusic8.bandcamp.com/album/ingnoth-ep) · The four pieces by Vibrazione Perpetua are all called “Untitled”. Track numbers follow the order on the EP. [Credits](https://soundcloud.com/lilu23)
- KZM · [TeknoLiberty](https://kzm-barbarcrew.bandcamp.com/album/teknoliberty-ep) · “TeknoLiberty” and “Repetitive Concepts” are on KZM’s SoundCloud. The third track has no confirmed public playback link. Still unavailable — The Tekno Dynasty
- Dréa Yang · [She Is](https://greensunflowa.bandcamp.com/album/she-is-ep) · The first two tracks are available on Bandcamp. The third track has no confirmed public playback link. Still unavailable — She's breaking the loops
- MadmatiK · [Unbreakable](https://madmatik.bandcamp.com/album/unbreakable-2-tracks-ep) · The two tracks are also available as “I Am Unbreakable” and “Wicked Dance”. Each has a Bandcamp single and an earlier SoundCloud upload.
- MadmatiK · [Time Travel EP](https://madmatik.bandcamp.com/album/time-travel-ep) · MadmatiK shares the title track with M.I.N.D.S.? and wrote “Wormhole”. The EP opens with a solo recording by the guest artist. [M.I.N.D.S.? — 2077](https://madmatik.bandcamp.com/track/m-i-n-d-s-2077)

## Other reviewed releases

- Makunouchi Bento · [Scame](https://makunouchibento.bandcamp.com/album/scame) · The artist directs listeners to the original label page for the three recordings on this EP. [Source](https://inpuj.bandcamp.com/album/scame)
- Dragomir · [Mesmerizing](https://dragomir.bandcamp.com/album/mesmerizing) · The artist lists this release on 7 June 2018. The page has no track list or confirmed playback links.
- Dordeduh · [Har (Luxus)](https://dordeduh.bandcamp.com/album/har-luxus) · Dordeduh recorded two additional pieces for the artbook’s bonus CD. Neither has a confirmed public stream. [Source](https://www.metal1.info/interviews/dordeduh-har-2021/?lang=english) Still unavailable — Vraci de nord (Extended), Nord
- Nu Zau · [Easy Liquid EP](https://nuzau.bandcamp.com/album/easy-liquid-ep) · All four tracks on this release are credited to Matichap. They are excluded from Nu Zau’s recordings.
- Fanfare Ciocărlia · [Radio Pascani](https://fanfareciocarlia.bandcamp.com/album/radio-pascani) · Piranha Records supplies the track list and individual recordings for the 1998 album. [Source](https://piranha-records.bandcamp.com/album/radio-pascani-1)
- Silent Strike · [Ghostophonia](https://silentstrike.bandcamp.com/album/ghostophonia) · Makunouchi Bento hosts the 13 tracks from this joint release with Silent Strike. [Source](https://makunouchibento.bandcamp.com/album/ghostophonia)
- Fanfare Ciocărlia · [Iag Bari](https://fanfareciocarlia.bandcamp.com/album/lag-bari) · The full track list and individual recordings are available from Piranha Records. The archive uses the 2001 release year. [Source](https://piranha-records.bandcamp.com/album/iag-bari-1)
- Fanfare Ciocărlia · [Baro Biao](https://fanfareciocarlia.bandcamp.com/album/baro-biao-world-wide-wedding) · Piranha Records supplies the track list and recordings for this 1999 release. [Source](https://piranha-records.bandcamp.com/album/baro-biao-1)
- The Ambientalist · [A Longer Story, Pt. 4](https://theambientalist.bandcamp.com/album/a-longer-story-pt-4) · Each of the four extended mixes appears twice in the release metadata. The archive links to the playable copy of each version.
- Youthopian · [Arcade Girl](https://youthopian.bandcamp.com/album/arcade-girl-lp-2) · The ten recordings on this album are available individually from Future 80’s Records. [Source](https://future80s.bandcamp.com/album/arcade-girl)
- Gani · [Rimă organizată](https://ganiofficial.bandcamp.com/album/gani-rim-organizat-lp-2013) · Track 14, “Alter ego rap”, is linked to Gani’s YouTube upload. [Source](https://www.youtube.com/watch?v=7aF44a5Mis4)

## Review of the 29 held recordings

- [ADiss & Šorty](https://megrov.bandcamp.com/track/lalala-intro-dirty) · unresolved · Lalala (Intro Dirty) is labelled as a DJ intro. No editor is named. Megrov’s Bucharest profile establishes the host’s location only. [Evidence 1](https://megrov.bandcamp.com/track/butizzit)
- [Algiers & Zach de la Rocha](https://lilobeah.bandcamp.com/album/irreversible-damage) · confirmed · The release credits Petru Bîrlădeanu with production, mixing and mastering and OBEAH with concept and artwork. The second track keeps its own performance credit. Only the Dub carries the duo’s confirmed remix credit. [Evidence 1](https://lilobeah.bandcamp.com/track/irreversible-damage-version) · [Evidence 2](https://lilobeah.bandcamp.com/track/irreversible-damage-dub)
- [Unknown Artist](https://adakaleh.bandcamp.com/track/blacktooney-03) · unresolved · Ada Kaleh’s page explicitly credits Unknown Artist. Playedby.wav lists Bender under the same catalog number. Neither source identifies Ada Kaleh as the performer or establishes that these are the same recording. [Evidence 1](https://adakaleh.bandcamp.com/music) · [Evidence 2](https://playedbywav.bandcamp.com/track/bender-dream-on-blacktooney03)
- [19.94](https://cosmintrg.bandcamp.com/album/narr-day-narr-day-remodulated) · separate · 50 Weapons credits the original Narr Day to 19.94. Cosmin TRG’s contribution is Narr Day Remodulated, already in the directory. [Evidence 1](https://50weapons.bandcamp.com/album/50weapons-r-i-p)
- [Midi 2 Wave](https://mrpanksament.bandcamp.com/album/demo-2024) · confirmed · The album names Attila Kárpáthy as writer and performer of all four demos. His Pansament credits also identify him as Attila Blága and document his work in Romania. [Evidence 1](https://mrpanksament.bandcamp.com/track/punk-aint-dead-live-craiova-1990)
- [Various artists](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity) · separate · Nu Zau curated this compilation. The directory includes recordings by GAAP, Triptil, Mihai Pol and Nu Zau. The other 16 recordings carry separate artist credits. The two editions establish their place on the compilation, but no further Romanian artist connection was verified. [Evidence 1](https://playedbywav.bandcamp.com/album/voices-of-giving-2-half-bloom)
- [Dismal](https://deepsect.bandcamp.com/track/cernavoda) · unresolved · Cernavoda is credited to Dismal. The place name and the host’s Constanța tag do not establish the producer’s identity. [Evidence 1](https://deepsect.bandcamp.com/track/guillotine) · [Evidence 2](https://soundcloud.com/deepsect)
- [Dismal](https://deepsect.bandcamp.com/track/still) · unresolved · Still credits Dismal. Deepsect lists this single among its releases without identifying Dismal as an alias. [Evidence 1](https://deepsect.bandcamp.com/track/guillotine) · [Evidence 2](https://soundcloud.com/deepsect)
- [Dismal](https://deepsect.bandcamp.com/track/dive) · unresolved · Dive credits Dismal and cites a separate mastering account. No performer link to Deepsect or Romania was confirmed. [Evidence 1](https://deepsect.bandcamp.com/track/guillotine) · [Evidence 2](https://soundcloud.com/deepsect)
- [Dismal](https://deepsect.bandcamp.com/track/fractured) · unresolved · Fractured credits Dismal. The publishing profile is based in Constanța, but the track page gives no further artist details. [Evidence 1](https://deepsect.bandcamp.com/track/guillotine) · [Evidence 2](https://soundcloud.com/deepsect)
- [Dismal](https://deepsect.bandcamp.com/track/shibari) · unresolved · Shibari links to the old dismal1 SoundCloud handle, also cited by SUB garden. The profile returns HTTP 404. There is no confirmed connection to Deepsect. [Evidence 1](https://subgarden.bandcamp.com/album/critical-beyond-time-sgdn007)

## Release pages needing individual review

- 4 reviewed titles without a confirmed playback link. See the release notes above.
- 0 additional track positions with no public stream on the release page.
- 53 playable entries awaiting confirmation of an artist credit or local connection.
- 74 separate guest or label recordings without a credit for the host artist.
- 13 production packs and 8 other items outside the recording selection.

### Upcoming dates reported by the publisher

The date has been checked. The refresh will revisit these pages on or after the listed day.

- 2034-04-07 · [t-e-m-p-o](https://psyh.bandcamp.com/track/t-e-m-p-o)

### Production material

Loop libraries, individual samples and pack demos are excluded from the recording count.

- [proton-kid-tech-percs-sample-pack-vol-1](https://protonkid.bandcamp.com/album/proton-kid-tech-percs-sample-pack-vol-1) · 2 entries
- [proton-kid-robotic-soundscapes-sequences-sample-pack](https://protonkid.bandcamp.com/album/proton-kid-robotic-soundscapes-sequences-sample-pack) · 1 entries
- [volume-ii-proton-kid-technoid-techno-dnb-sample-pack](https://protonkid.bandcamp.com/album/volume-ii-proton-kid-technoid-techno-dnb-sample-pack) · 1 entries
- [signature-sample-pack-vol-2](https://lascumusic.bandcamp.com/album/signature-sample-pack-vol-2) · 39 entries
- [andrei-c-deeptech-sample-pack](https://andreic1.bandcamp.com/album/andrei-c-deeptech-sample-pack) · 1 entries
- [shinbu-sample-pack-vol-i](https://shinbu.bandcamp.com/album/shinbu-sample-pack-vol-i) · 573 entries
- [proton-kid-technoid-techno-dnb-sample-pack](https://protonkid.bandcamp.com/album/proton-kid-technoid-techno-dnb-sample-pack) · 1 entries
- [proton-kids-phase-plant-presets-1](https://protonkid.bandcamp.com/album/proton-kids-phase-plant-presets-1) · 1 entries
- [dark-sounds-sample-pack](https://lascumusic.bandcamp.com/album/dark-sounds-sample-pack) · 33 entries
- [proton-kid-signature-sound-samplepack](https://protonkid.bandcamp.com/album/proton-kid-signature-sound-samplepack) · 1 entries
- [signature-sample-pack](https://lascumusic.bandcamp.com/album/signature-sample-pack) · 48 entries
- [glitched-percussive-loops](https://lascumusic.bandcamp.com/album/glitched-percussive-loops) · 31 entries
- [construction-kit](https://lascumusic.bandcamp.com/album/construction-kit) · 7 entries

### Previews, spoken material and full-album duplicates

- [ApolloSnippet](https://lascumusic.bandcamp.com/track/apollo-snippet)
- [Another WorldSnippet](https://lascumusic.bandcamp.com/track/another-world-snippet)
- [Elements EP (Intro & Preview)](https://cricha.bandcamp.com/track/elements-ep-intro-preview)
- [Ep.1 (EN) - Introduction to Nelu Lazar's arts & music universe - Acoustic Prosodies with Nelu Lazar](https://nelulazar.bandcamp.com/track/ep-1-en-introduction-to-nelu-lazars-arts-music-universe-acoustic-prosodies-with-nelu-lazar)
- [Ep. 2 (EN) - Once upon a rock opera "The Seasons' Journey" - Acoustic Prosodies with Nelu Lazar](https://nelulazar.bandcamp.com/track/ep-2-en-once-upon-a-rock-opera-the-seasons-journey-acoustic-prosodies-with-nelu-lazar)
- [Ep. 3 (EN) -  Behind the scenes of “Love Lives On” official video - Acoustic Prosodies with Nelu Lazar](https://nelulazar.bandcamp.com/track/ep-3-en-behind-the-scenes-of-love-lives-on-official-video-acoustic-prosodies-with-nelu-lazar)
- [dunkelbunt, Protoje, A-WA, Fanfare Ciocarlia, Nese Karaböcek, Sara Lugo, Dream Noir - Dunkelbunt Social Club Snippets (Vinyl Bundle Only)](https://fanfareciocarlia.bandcamp.com/track/dunkelbunt-social-club-snippets-vinyl-bundle-only)
- [Resurrection FULL ALBUM (one track)](https://taine.bandcamp.com/track/resurrection-full-album-one-track)

### Separate artists on shared releases

These tracks have their own artist credits. The source account alone does not establish a connection to a Romanian scene.

- [Gammon — Tigran Sound - Mezcal Jecson](https://gammonro.bandcamp.com/track/tigran-sound-mezcal-jecson) · [Release](https://gammonro.bandcamp.com/album/underfreq-ep)
- [Gammon — Tigran Sound - Kala](https://gammonro.bandcamp.com/track/tigran-sound-kala) · [Release](https://gammonro.bandcamp.com/album/underfreq-ep)
- [Antonio Rizzo & Treptat — Antonio Rizzo - L'Aurora](https://treptat.bandcamp.com/track/antonio-rizzo-laurora) · [Release](https://treptat.bandcamp.com/album/aurora-refracta-ep)
- [Venter — Anhel Vladyslav - Get High](https://venterofc.bandcamp.com/track/anhel-vladyslav-get-high) · [Release](https://venterofc.bandcamp.com/album/anhel-vladyslav-get-high)
- [Bleep - Flika](https://makunouchibento.bandcamp.com/track/flika-3) · [Release](https://makunouchibento.bandcamp.com/album/flika)
- [Leenak - Nuits d'hiver, neige et radio reveil](https://makunouchibento.bandcamp.com/track/nuits-dhiver-neige-et-radio-reveil) · [Release](https://makunouchibento.bandcamp.com/album/miopedi-errata)
- [Leenak - Tintamarre](https://makunouchibento.bandcamp.com/track/tintamarre) · [Release](https://makunouchibento.bandcamp.com/album/miopedi-errata)
- [Leenak - Une nuit, ennui](https://makunouchibento.bandcamp.com/track/une-nuit-ennui) · [Release](https://makunouchibento.bandcamp.com/album/miopedi)
- [Leenak - Autoroute en forme de cigarette](https://makunouchibento.bandcamp.com/track/autoroute-en-forme-de-cigarette) · [Release](https://makunouchibento.bandcamp.com/album/miopedi)
- [Leenak - Voleur d'averses pommelés](https://makunouchibento.bandcamp.com/track/voleur-daverses-pommel-s) · [Release](https://makunouchibento.bandcamp.com/album/miopedi)
- [19.94 - Narr Day](https://cosmintrg.bandcamp.com/track/narr-day) · [Release](https://cosmintrg.bandcamp.com/album/narr-day-narr-day-remodulated)
- [Marina Verdi - Shamanwoman (original version)](https://barac.bandcamp.com/track/shamanwoman-original-version) · [Release](https://barac.bandcamp.com/album/barac-marina-verdi-metanoia)
- [Baltazar - Viento en popawav](https://barac.bandcamp.com/track/viento-en-popawav) · [Release](https://barac.bandcamp.com/album/barac-baltazar-drums)
- [Morley - Side 2 side](https://nuzau.bandcamp.com/track/side-2-side) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [Miata Boys - Werk](https://nuzau.bandcamp.com/track/werk) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [Sarahrey - Kuriyama](https://nuzau.bandcamp.com/track/kuriyama) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [Rdl.wav - Hit that](https://nuzau.bandcamp.com/track/hit-that) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [Okain - Old soul](https://nuzau.bandcamp.com/track/old-soul) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [Etienne B - Basics](https://nuzau.bandcamp.com/track/basics) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [JNJS - Ready state](https://nuzau.bandcamp.com/track/ready-state) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [Enzo Leep - Come on](https://nuzau.bandcamp.com/track/come-on) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [Brennan - Soul food](https://nuzau.bandcamp.com/track/soul-food) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [E.T.H. & Palmiz - Fuerza bruta](https://nuzau.bandcamp.com/track/fuerza-bruta) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [J:me - Tought control](https://nuzau.bandcamp.com/track/tought-control) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [Dj Beluga92 - Sporting](https://nuzau.bandcamp.com/track/sporting) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [Kastro (UK) - Ride or die](https://nuzau.bandcamp.com/track/ride-or-die) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [GS5, Ross Kiser - Chargers](https://nuzau.bandcamp.com/track/chargers) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [Kevin Toro - Kepp the tune](https://nuzau.bandcamp.com/track/kepp-the-tune) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [RICCI & Paradom - Detroit pot luck](https://nuzau.bandcamp.com/track/detroit-pot-luck) · [Release](https://nuzau.bandcamp.com/album/voices-of-giving-2-charity)
- [Elias Tabares — You like that](https://nuzau.bandcamp.com/track/you-like-that) · [Release](https://nuzau.bandcamp.com/album/listen-to-the-radio-ep)
- [Elias Tabares — Listen to the radio (Dellacasa remix)](https://nuzau.bandcamp.com/track/listen-to-the-radio-dellacasa-remix) · [Release](https://nuzau.bandcamp.com/album/listen-to-the-radio-ep)
- [Elias Tabares — Listen to the radio](https://nuzau.bandcamp.com/track/listen-to-the-radio) · [Release](https://nuzau.bandcamp.com/album/listen-to-the-radio-ep)
- [Elias Tabares — Story project](https://nuzau.bandcamp.com/track/story-project) · [Release](https://nuzau.bandcamp.com/album/listen-to-the-radio-ep)
- [Elias Tabares — Boom](https://nuzau.bandcamp.com/track/boom) · [Release](https://nuzau.bandcamp.com/album/listen-to-the-radio-ep)
- [Benjamin (IT) — Basebass](https://nuzau.bandcamp.com/track/basebass) · [Release](https://nuzau.bandcamp.com/album/basebass-ep)
- [Benjamin (IT) — Basebass (E.T.H. Italy remix)](https://nuzau.bandcamp.com/track/basebass-e-t-h-italy-remix) · [Release](https://nuzau.bandcamp.com/album/basebass-ep)
- [Benjamin (IT) — Spicy Chicken Nuggets](https://nuzau.bandcamp.com/track/spicy-chicken-nuggets) · [Release](https://nuzau.bandcamp.com/album/basebass-ep)
- [Benjamin (IT) — Nice Sweet and Sexy](https://nuzau.bandcamp.com/track/nice-sweet-and-sexy) · [Release](https://nuzau.bandcamp.com/album/basebass-ep)
- [Benjamin (IT) — Trust](https://nuzau.bandcamp.com/track/trust) · [Release](https://nuzau.bandcamp.com/album/basebass-ep)
- [Loukar — This is what i do](https://nuzau.bandcamp.com/track/this-is-what-i-do) · [Release](https://nuzau.bandcamp.com/album/this-is-what-i-do-ep)
- [Loukar — We all have desires](https://nuzau.bandcamp.com/track/we-all-have-desires) · [Release](https://nuzau.bandcamp.com/album/this-is-what-i-do-ep)
- [VGA (AR) — Where i wanna be](https://nuzau.bandcamp.com/track/where-i-wanna-be) · [Release](https://nuzau.bandcamp.com/album/where-i-wanna-be-ep)
- [VGA (AR) — Don't care](https://nuzau.bandcamp.com/track/dont-care) · [Release](https://nuzau.bandcamp.com/album/where-i-wanna-be-ep)
- [GS5, Ross Kiser, Parmajawn — Acid baby](https://nuzau.bandcamp.com/track/acid-baby) · [Release](https://nuzau.bandcamp.com/album/projection-ep)
- [GS5, Ross Kiser, Parmajawn — The bells](https://nuzau.bandcamp.com/track/the-bells) · [Release](https://nuzau.bandcamp.com/album/projection-ep)
- [GS5, Ross Kiser, Parmajawn — Projection](https://nuzau.bandcamp.com/track/projection) · [Release](https://nuzau.bandcamp.com/album/projection-ep)
- [Hessa — People like to party](https://nuzau.bandcamp.com/track/people-like-to-party) · [Release](https://nuzau.bandcamp.com/album/people-like-to-party-ep)
- [Hessa — Late check out](https://nuzau.bandcamp.com/track/late-check-out) · [Release](https://nuzau.bandcamp.com/album/people-like-to-party-ep)
- [Hessa — Kata late](https://nuzau.bandcamp.com/track/kata-late) · [Release](https://nuzau.bandcamp.com/album/people-like-to-party-ep)
- [Hessa — The confident](https://nuzau.bandcamp.com/track/the-confident) · [Release](https://nuzau.bandcamp.com/album/people-like-to-party-ep)
- [J6 — Shaking it](https://nuzau.bandcamp.com/track/shaking-it) · [Release](https://nuzau.bandcamp.com/album/shaking-it-ep)
- [J6 — We want to rock](https://nuzau.bandcamp.com/track/we-want-to-rock) · [Release](https://nuzau.bandcamp.com/album/shaking-it-ep)
- [NI.ROD, Stea - Call me whenever, i'm ready](https://nuzau.bandcamp.com/track/call-me-whenever-im-ready) · [Release](https://nuzau.bandcamp.com/album/call-me-whenever-im-ready-ep)
- [NI.ROD — One shot](https://nuzau.bandcamp.com/track/one-shot) · [Release](https://nuzau.bandcamp.com/album/call-me-whenever-im-ready-ep)
- [NI.ROD — Lost in the crowd](https://nuzau.bandcamp.com/track/lost-in-the-crowd) · [Release](https://nuzau.bandcamp.com/album/call-me-whenever-im-ready-ep)
- [Andy Somoza — Indiscreto](https://nuzau.bandcamp.com/track/indiscreto) · [Release](https://nuzau.bandcamp.com/album/indiscreto-ep)
- [Andy Somoza — Intenso](https://nuzau.bandcamp.com/track/intenso) · [Release](https://nuzau.bandcamp.com/album/indiscreto-ep)
- [Andy Somoza — Baile bleep](https://nuzau.bandcamp.com/track/baile-bleep) · [Release](https://nuzau.bandcamp.com/album/indiscreto-ep)
- [Andy Somoza — 1410 (Morning mix)](https://nuzau.bandcamp.com/track/1410-morning-mix) · [Release](https://nuzau.bandcamp.com/album/indiscreto-ep)
- [Julian (AR) — Dirty mind](https://nuzau.bandcamp.com/track/dirty-mind) · [Release](https://nuzau.bandcamp.com/album/dirty-mind-ep)
- [Julian (AR) — Dirty mind (Vocal Dub)](https://nuzau.bandcamp.com/track/dirty-mind-vocal-dub) · [Release](https://nuzau.bandcamp.com/album/dirty-mind-ep)
- [Julian (AR) — Heart bumping](https://nuzau.bandcamp.com/track/heart-bumping) · [Release](https://nuzau.bandcamp.com/album/dirty-mind-ep)
- [Julian (AR) — Topsy kreetz](https://nuzau.bandcamp.com/track/topsy-kreetz) · [Release](https://nuzau.bandcamp.com/album/dirty-mind-ep)
- [Julian (AR) — You make me feel](https://nuzau.bandcamp.com/track/you-make-me-feel) · [Release](https://nuzau.bandcamp.com/album/dirty-mind-ep)
- [Just_Me — Ryzm](https://nuzau.bandcamp.com/track/ryzm) · [Release](https://nuzau.bandcamp.com/album/ryzm-ep)
- [Just_Me — Slapback](https://nuzau.bandcamp.com/track/slapback) · [Release](https://nuzau.bandcamp.com/album/ryzm-ep)
- [Just_Me — Pulse Player](https://nuzau.bandcamp.com/track/pulse-player) · [Release](https://nuzau.bandcamp.com/album/ryzm-ep)
- [Just_Me — Movin On](https://nuzau.bandcamp.com/track/movin-on) · [Release](https://nuzau.bandcamp.com/album/ryzm-ep)
- [Pauli — Take on](https://nuzau.bandcamp.com/track/take-on) · [Release](https://nuzau.bandcamp.com/album/outofwork002-pauli-take-on-ep)
- [Pauli — Bubbles](https://nuzau.bandcamp.com/track/bubbles) · [Release](https://nuzau.bandcamp.com/album/outofwork002-pauli-take-on-ep)
- [Pauli — RedFog](https://nuzau.bandcamp.com/track/redfog) · [Release](https://nuzau.bandcamp.com/album/outofwork002-pauli-take-on-ep)
- [Pauli — Cloudless](https://nuzau.bandcamp.com/track/cloudless) · [Release](https://nuzau.bandcamp.com/album/outofwork002-pauli-take-on-ep)
- [Mytrip - Night](https://valerinne.bandcamp.com/track/night-2) · [Release](https://valerinne.bandcamp.com/album/ahead-is-a-barren-land)
- [Sludge Meister - The Black Stag Witch](https://churchofcthulhu.bandcamp.com/track/the-black-stag-witch) · [Release](https://churchofcthulhu.bandcamp.com/album/swells-from-the-deep)

### Titles without a public Bandcamp stream

These titles are listed by the artist. Look for an equivalent recording or an official upload before adding a playback link. The separate tekno review above covers alternative sources for those seven releases.


### Partial or shared credits

At least one track could not be linked automatically. Verify the credited artist, whether playback is public and the version before adding a direct URL.

- Megrov · [lalala-intro-dirty](https://megrov.bandcamp.com/track/lalala-intro-dirty)
  - [ADiss & Šorty - Lalala (Intro Dirty)](https://megrov.bandcamp.com/track/lalala-intro-dirty)
- Ada Kaleh · [blacktooney-03](https://adakaleh.bandcamp.com/track/blacktooney-03)
  - [Unknown Artist - Blacktooney 03](https://adakaleh.bandcamp.com/track/blacktooney-03)
- Deepsect · [cernavoda](https://deepsect.bandcamp.com/track/cernavoda)
  - [Dismal - Cernavoda](https://deepsect.bandcamp.com/track/cernavoda)
- Deepsect · [still](https://deepsect.bandcamp.com/track/still)
  - [Dismal - Still](https://deepsect.bandcamp.com/track/still)
- Deepsect · [dive](https://deepsect.bandcamp.com/track/dive)
  - [Dismal - Dive](https://deepsect.bandcamp.com/track/dive)
- Deepsect · [fractured](https://deepsect.bandcamp.com/track/fractured)
  - [Dismal - Fractured](https://deepsect.bandcamp.com/track/fractured)
- Deepsect · [shibari](https://deepsect.bandcamp.com/track/shibari)
  - [Dismal - Shibari](https://deepsect.bandcamp.com/track/shibari)
- Alba Ecstasy · [d-mmerlicht](https://albaecstasy.bandcamp.com/album/d-mmerlicht)
  - [Hieronymus — Dämmerlicht, part 1](https://albaecstasy.bandcamp.com/track/d-mmerlicht-part-1)
  - [Hieronymus — Dämmerlicht, part 2](https://albaecstasy.bandcamp.com/track/d-mmerlicht-part-2)
  - [Hieronymus — Dämmerlicht, part 3](https://albaecstasy.bandcamp.com/track/d-mmerlicht-part-3)
- Alba Ecstasy · [focus](https://albaecstasy.bandcamp.com/album/focus)
  - [Frederich Shuller — Lost in Transition](https://albaecstasy.bandcamp.com/track/lost-in-transition)
  - [Frederich Shuller — Vertex](https://albaecstasy.bandcamp.com/track/vertex)
  - [Frederich Shuller — Drfiting Away](https://albaecstasy.bandcamp.com/track/drfiting-away)
  - [Frederich Shuller — Focus](https://albaecstasy.bandcamp.com/track/focus)
  - [Frederich Shuller — I Am Here and Now](https://albaecstasy.bandcamp.com/track/i-am-here-and-now)
- Alba Ecstasy · [quantum-principles](https://albaecstasy.bandcamp.com/album/quantum-principles)
  - [Frederich Shuller — Entropy](https://albaecstasy.bandcamp.com/track/entropy)
  - [Frederich Shuller — Plasma](https://albaecstasy.bandcamp.com/track/plasma)
  - [Frederich Shuller — Obstinate electrons](https://albaecstasy.bandcamp.com/track/obstinate-electrons)
  - [Frederich Shuller — Pulsating ions](https://albaecstasy.bandcamp.com/track/pulsating-ions)
- Alba Ecstasy · [sacramental-confession](https://albaecstasy.bandcamp.com/album/sacramental-confession)
  - [Frederich Shuller — Dark Times](https://albaecstasy.bandcamp.com/track/dark-times)
  - [Frederich Shuller — Exodus](https://albaecstasy.bandcamp.com/track/exodus)
  - [Frederich Shuller — Morning Star](https://albaecstasy.bandcamp.com/track/morning-star)
  - [Frederich Shuller — Omnipresence](https://albaecstasy.bandcamp.com/track/omnipresence)
  - [Frederich Shuller — Blitzkrieg](https://albaecstasy.bandcamp.com/track/blitzkrieg)
  - [Frederich Shuller — De Citate Dei](https://albaecstasy.bandcamp.com/track/de-citate-dei)
- Alba Ecstasy · [the-story-of-a-dying-sun](https://albaecstasy.bandcamp.com/album/the-story-of-a-dying-sun)
  - [Alba Ecstasy  Frederich Shuller — Silver Sun](https://albaecstasy.bandcamp.com/track/silver-sun)
  - [Alba Ecstasy  Frederich Shuller — Luminance](https://albaecstasy.bandcamp.com/track/luminance)
  - [Alba Ecstasy  Frederich Shuller — Magnetic reconnection](https://albaecstasy.bandcamp.com/track/magnetic-reconnection)
  - [Alba Ecstasy  Frederich Shuller — The story of a dying Sun](https://albaecstasy.bandcamp.com/track/the-story-of-a-dying-sun)
- Alba Ecstasy · [breathing](https://albaecstasy.bandcamp.com/album/breathing)
  - [Frederich Shuller — Breathing](https://albaecstasy.bandcamp.com/track/breathing)
  - [Frederich Shuller — This smoldering fire inside me](https://albaecstasy.bandcamp.com/track/this-smoldering-fire-inside-me)
  - [Frederich Shuller — Intense audition](https://albaecstasy.bandcamp.com/track/intense-audition)
  - [Frederich Shuller — Stability](https://albaecstasy.bandcamp.com/track/stability)
- Alba Ecstasy · [voyager-2015](https://albaecstasy.bandcamp.com/album/voyager-2015)
  - [Frederich Shuller — Running away](https://albaecstasy.bandcamp.com/track/running-away)
  - [Frederich Shuller — In my mind](https://albaecstasy.bandcamp.com/track/in-my-mind)
  - [Frederich Shuller — Voyager](https://albaecstasy.bandcamp.com/track/voyager)
  - [Frederich Shuller — Flowing smoothly](https://albaecstasy.bandcamp.com/track/flowing-smoothly)
  - [Frederich Shuller — The alchemy of a state](https://albaecstasy.bandcamp.com/track/the-alchemy-of-a-state)
- Alba Ecstasy · [time-machine](https://albaecstasy.bandcamp.com/album/time-machine)
  - [Frederich Shuller — Eternity](https://albaecstasy.bandcamp.com/track/eternity)
  - [Frederich Shuller — Changing lanes](https://albaecstasy.bandcamp.com/track/changing-lanes)
  - [Frederich Shuller — Reversed Time](https://albaecstasy.bandcamp.com/track/reversed-time)
  - [Frederich Shuller — On the clock](https://albaecstasy.bandcamp.com/track/on-the-clock)
  - [Frederich Shuller — Neverlasting](https://albaecstasy.bandcamp.com/track/neverlasting)
- Alba Ecstasy · [endless-time](https://albaecstasy.bandcamp.com/album/endless-time)
  - [Frederich Shuller — Endless Time - part 1](https://albaecstasy.bandcamp.com/track/endless-time-part-1)
  - [Frederich Shuller — Endless Time - part 2](https://albaecstasy.bandcamp.com/track/endless-time-part-2)
- Alba Ecstasy · [the-untitled-album](https://albaecstasy.bandcamp.com/album/the-untitled-album)
  - [Frederich Shuller — Untitled part 1](https://albaecstasy.bandcamp.com/track/untitled-part-1)
  - [Frederich Shuller — Untitled part 2](https://albaecstasy.bandcamp.com/track/untitled-part-2)
  - [Frederich Shuller — Untitled part 3](https://albaecstasy.bandcamp.com/track/untitled-part-3)
  - [Frederich Shuller — Untitled part 4&5](https://albaecstasy.bandcamp.com/track/untitled-part-4-5)
- GROBIAN · [chemare-la-v-n-toare](https://grobian1.bandcamp.com/track/chemare-la-v-n-toare)
  - [Mircea the Miner - Chemare la vânătoare](https://grobian1.bandcamp.com/track/chemare-la-v-n-toare)
- GROBIAN · [maramure-mysteries](https://grobian1.bandcamp.com/album/maramure-mysteries)
  - [Bogdan the bard — Fata Pădurii](https://grobian1.bandcamp.com/track/fata-p-durii)
  - [Bogdan the bard — Pintea](https://grobian1.bandcamp.com/track/pintea)
- Robert David · [dont-leave-me-robert-david-remix](https://robertdavid1.bandcamp.com/track/dont-leave-me-robert-david-remix)
  - [Moby - Don't leave me (Robert David Remix)](https://robertdavid1.bandcamp.com/track/dont-leave-me-robert-david-remix)

## Artists with one recording in a scene

### Free tekno, hardcore & sound systems

[Adfekt](http://127.0.0.1:4386/romania/?scene=tekno&artist=Adfekt#recordings) · [Al.go.re](http://127.0.0.1:4386/romania/?scene=tekno&artist=Al.go.re#recordings) · [Altered](http://127.0.0.1:4386/romania/?scene=tekno&artist=Altered#recordings) · [Baarek](http://127.0.0.1:4386/romania/?scene=tekno&artist=Baarek#recordings) · [CSKN](http://127.0.0.1:4386/romania/?scene=tekno&artist=CSKN#recordings) · [Dani El](http://127.0.0.1:4386/romania/?scene=tekno&artist=Dani%20El#recordings) · [Dave](http://127.0.0.1:4386/romania/?scene=tekno&artist=Dave#recordings) · [Dave.LXR](http://127.0.0.1:4386/romania/?scene=tekno&artist=Dave.LXR#recordings) · [Direct Din Dormitor](http://127.0.0.1:4386/romania/?scene=tekno&artist=Direct%20Din%20Dormitor#recordings) · [DJ Hauge](http://127.0.0.1:4386/romania/?scene=tekno&artist=DJ%20Hauge#recordings) · [Dr. Drew](http://127.0.0.1:4386/romania/?scene=tekno&artist=Dr.%20Drew#recordings) · [Eynsof](http://127.0.0.1:4386/romania/?scene=tekno&artist=Eynsof#recordings) · [Eynsof23](http://127.0.0.1:4386/romania/?scene=tekno&artist=Eynsof23#recordings) · [Fatcore](http://127.0.0.1:4386/romania/?scene=tekno&artist=Fatcore#recordings) · [Fukdup](http://127.0.0.1:4386/romania/?scene=tekno&artist=Fukdup#recordings) · [Giorgio Presti](http://127.0.0.1:4386/romania/?scene=tekno&artist=Giorgio%20Presti#recordings) · [holló](http://127.0.0.1:4386/romania/?scene=tekno&artist=holl%C3%B3#recordings) · [Injektah](http://127.0.0.1:4386/romania/?scene=tekno&artist=Injektah#recordings) · [JANO](http://127.0.0.1:4386/romania/?scene=tekno&artist=JANO#recordings) · [JARO](http://127.0.0.1:4386/romania/?scene=tekno&artist=JARO#recordings) · [K-Lu](http://127.0.0.1:4386/romania/?scene=tekno&artist=K-Lu#recordings) · [K89](http://127.0.0.1:4386/romania/?scene=tekno&artist=K89#recordings) · [Koda](http://127.0.0.1:4386/romania/?scene=tekno&artist=Koda#recordings) · [Korus](http://127.0.0.1:4386/romania/?scene=tekno&artist=Korus#recordings) · [La Otter](http://127.0.0.1:4386/romania/?scene=tekno&artist=La%20Otter#recordings) · [Lil’ Nahūatl](http://127.0.0.1:4386/romania/?scene=tekno&artist=Lil%E2%80%99%20Nah%C5%ABatl#recordings) · [M.I.N.D.S.?](http://127.0.0.1:4386/romania/?scene=tekno&artist=M.I.N.D.S.%3F#recordings) · [Mawzoth](http://127.0.0.1:4386/romania/?scene=tekno&artist=Mawzoth#recordings) · [MC Isti](http://127.0.0.1:4386/romania/?scene=tekno&artist=MC%20Isti#recordings) · [Medlock](http://127.0.0.1:4386/romania/?scene=tekno&artist=Medlock#recordings) · [Meiremax](http://127.0.0.1:4386/romania/?scene=tekno&artist=Meiremax#recordings) · [MetronΩhm](http://127.0.0.1:4386/romania/?scene=tekno&artist=Metron%CE%A9hm#recordings) · [Mich](http://127.0.0.1:4386/romania/?scene=tekno&artist=Mich#recordings) · [MR.Cryptik](http://127.0.0.1:4386/romania/?scene=tekno&artist=MR.Cryptik#recordings) · [Nevraltik](http://127.0.0.1:4386/romania/?scene=tekno&artist=Nevraltik#recordings) · [Oracol](http://127.0.0.1:4386/romania/?scene=tekno&artist=Oracol#recordings) · [Orbeone](http://127.0.0.1:4386/romania/?scene=tekno&artist=Orbeone#recordings) · [Patasti](http://127.0.0.1:4386/romania/?scene=tekno&artist=Patasti#recordings) · [Psy Welder](http://127.0.0.1:4386/romania/?scene=tekno&artist=Psy%20Welder#recordings) · [Rexaiws](http://127.0.0.1:4386/romania/?scene=tekno&artist=Rexaiws#recordings) · [Rudis Materia](http://127.0.0.1:4386/romania/?scene=tekno&artist=Rudis%20Materia#recordings) · [SHMИ](http://127.0.0.1:4386/romania/?scene=tekno&artist=SHM%D0%98#recordings) · [smK](http://127.0.0.1:4386/romania/?scene=tekno&artist=smK#recordings) · [Spiralx](http://127.0.0.1:4386/romania/?scene=tekno&artist=Spiralx#recordings) · [STITCH](http://127.0.0.1:4386/romania/?scene=tekno&artist=STITCH#recordings) · [Sylar](http://127.0.0.1:4386/romania/?scene=tekno&artist=Sylar#recordings) · [Tobe:n](http://127.0.0.1:4386/romania/?scene=tekno&artist=Tobe%3An#recordings) · [TONYXXX23](http://127.0.0.1:4386/romania/?scene=tekno&artist=TONYXXX23#recordings) · [Trackwasher](http://127.0.0.1:4386/romania/?scene=tekno&artist=Trackwasher#recordings) · [Vart’nilu](http://127.0.0.1:4386/romania/?scene=tekno&artist=Vart%E2%80%99nilu#recordings) · [Victor Naga](http://127.0.0.1:4386/romania/?scene=tekno&artist=Victor%20Naga#recordings) · [WOODR3K](http://127.0.0.1:4386/romania/?scene=tekno&artist=WOODR3K#recordings) · [Zabbo](http://127.0.0.1:4386/romania/?scene=tekno&artist=Zabbo#recordings)

### Romanian minimal & house

[77hz](http://127.0.0.1:4386/romania/?scene=minimal&artist=77hz#recordings) · [77Mushrooms](http://127.0.0.1:4386/romania/?scene=minimal&artist=77Mushrooms#recordings) · [A.Ni](http://127.0.0.1:4386/romania/?scene=minimal&artist=A.Ni#recordings) · [Adrianho, Chazzy Chaz](http://127.0.0.1:4386/romania/?scene=minimal&artist=Adrianho%2C%20Chazzy%20Chaz#recordings) · [Adrianho, Robson](http://127.0.0.1:4386/romania/?scene=minimal&artist=Adrianho%2C%20Robson#recordings) · [Alan Junior](http://127.0.0.1:4386/romania/?scene=minimal&artist=Alan%20Junior#recordings) · [Alex Simori](http://127.0.0.1:4386/romania/?scene=minimal&artist=Alex%20Simori#recordings) · [Anas M](http://127.0.0.1:4386/romania/?scene=minimal&artist=Anas%20M#recordings) · [Andrey Djackonda](http://127.0.0.1:4386/romania/?scene=minimal&artist=Andrey%20Djackonda#recordings) · [Arapu, Little Hado](http://127.0.0.1:4386/romania/?scene=minimal&artist=Arapu%2C%20Little%20Hado#recordings) · [Arseniu, Alpha Bite](http://127.0.0.1:4386/romania/?scene=minimal&artist=Arseniu%2C%20Alpha%20Bite#recordings) · [Arthus](http://127.0.0.1:4386/romania/?scene=minimal&artist=Arthus#recordings) · [Austin](http://127.0.0.1:4386/romania/?scene=minimal&artist=Austin#recordings) · [Austin Ro](http://127.0.0.1:4386/romania/?scene=minimal&artist=Austin%20Ro#recordings) · [Avidel](http://127.0.0.1:4386/romania/?scene=minimal&artist=Avidel#recordings) · [Badinule](http://127.0.0.1:4386/romania/?scene=minimal&artist=Badinule#recordings) · [Bar Za](http://127.0.0.1:4386/romania/?scene=minimal&artist=Bar%20Za#recordings) · [Barac & R.hitect](http://127.0.0.1:4386/romania/?scene=minimal&artist=Barac%20%26%20R.hitect#recordings) · [Barac & Ursul](http://127.0.0.1:4386/romania/?scene=minimal&artist=Barac%20%26%20Ursul#recordings) · [Baraso](http://127.0.0.1:4386/romania/?scene=minimal&artist=Baraso#recordings) · [Bashkim](http://127.0.0.1:4386/romania/?scene=minimal&artist=Bashkim#recordings) · [Beiger](http://127.0.0.1:4386/romania/?scene=minimal&artist=Beiger#recordings) · [Black/Tuesday](http://127.0.0.1:4386/romania/?scene=minimal&artist=Black%2FTuesday#recordings) · [Blanilla](http://127.0.0.1:4386/romania/?scene=minimal&artist=Blanilla#recordings) · [Boggy & Mse](http://127.0.0.1:4386/romania/?scene=minimal&artist=Boggy%20%26%20Mse#recordings) · [Boggy, Mse](http://127.0.0.1:4386/romania/?scene=minimal&artist=Boggy%2C%20Mse#recordings) · [Brand](http://127.0.0.1:4386/romania/?scene=minimal&artist=Brand#recordings) · [Brehi](http://127.0.0.1:4386/romania/?scene=minimal&artist=Brehi#recordings) · [Bucurie](http://127.0.0.1:4386/romania/?scene=minimal&artist=Bucurie#recordings) · [Carpu](http://127.0.0.1:4386/romania/?scene=minimal&artist=Carpu#recordings) · [Cheise](http://127.0.0.1:4386/romania/?scene=minimal&artist=Cheise#recordings) · [Choof SNK](http://127.0.0.1:4386/romania/?scene=minimal&artist=Choof%20SNK#recordings) · [Chris Odt](http://127.0.0.1:4386/romania/?scene=minimal&artist=Chris%20Odt#recordings) · [Clarkent & Venter](http://127.0.0.1:4386/romania/?scene=minimal&artist=Clarkent%20%26%20Venter#recordings) · [Cojoc & Moldovan](http://127.0.0.1:4386/romania/?scene=minimal&artist=Cojoc%20%26%20Moldovan#recordings) · [CONSTANT & Lascu](http://127.0.0.1:4386/romania/?scene=minimal&artist=CONSTANT%20%26%20Lascu#recordings) · [Cosmjn & Lizz](http://127.0.0.1:4386/romania/?scene=minimal&artist=Cosmjn%20%26%20Lizz#recordings) · [Crescent, Gorbani](http://127.0.0.1:4386/romania/?scene=minimal&artist=Crescent%2C%20Gorbani#recordings) · [Cristi Cons & Sublee](http://127.0.0.1:4386/romania/?scene=minimal&artist=Cristi%20Cons%20%26%20Sublee#recordings) · [Cristi Murar & Bexu](http://127.0.0.1:4386/romania/?scene=minimal&artist=Cristi%20Murar%20%26%20Bexu#recordings) · [Csurt](http://127.0.0.1:4386/romania/?scene=minimal&artist=Csurt#recordings) · [D:ZZY](http://127.0.0.1:4386/romania/?scene=minimal&artist=D%3AZZY#recordings) · [Daniel Meister](http://127.0.0.1:4386/romania/?scene=minimal&artist=Daniel%20Meister#recordings) · [Dark Syndicate](http://127.0.0.1:4386/romania/?scene=minimal&artist=Dark%20Syndicate#recordings) · [Depeche Mode](http://127.0.0.1:4386/romania/?scene=minimal&artist=Depeche%20Mode#recordings) · [Dirty Culture](http://127.0.0.1:4386/romania/?scene=minimal&artist=Dirty%20Culture#recordings) · [Djosh](http://127.0.0.1:4386/romania/?scene=minimal&artist=Djosh#recordings) · [Dot13](http://127.0.0.1:4386/romania/?scene=minimal&artist=Dot13#recordings) · [Double Dash](http://127.0.0.1:4386/romania/?scene=minimal&artist=Double%20Dash#recordings) · [Dragos Ilici](http://127.0.0.1:4386/romania/?scene=minimal&artist=Dragos%20Ilici#recordings) · [Dragutesku & Deez](http://127.0.0.1:4386/romania/?scene=minimal&artist=Dragutesku%20%26%20Deez#recordings) · [Dragutesku, Laola](http://127.0.0.1:4386/romania/?scene=minimal&artist=Dragutesku%2C%20Laola#recordings) · [Dubet](http://127.0.0.1:4386/romania/?scene=minimal&artist=Dubet#recordings) · [Ecum](http://127.0.0.1:4386/romania/?scene=minimal&artist=Ecum#recordings) · [Electric State](http://127.0.0.1:4386/romania/?scene=minimal&artist=Electric%20State#recordings) · [Enivrèz Vous](http://127.0.0.1:4386/romania/?scene=minimal&artist=Enivr%C3%A8z%20Vous#recordings) · [Enivrez Vous, Trik](http://127.0.0.1:4386/romania/?scene=minimal&artist=Enivrez%20Vous%2C%20Trik#recordings) · [ErebusSynth23](http://127.0.0.1:4386/romania/?scene=minimal&artist=ErebusSynth23#recordings) · [Fady](http://127.0.0.1:4386/romania/?scene=minimal&artist=Fady#recordings) · [Felix & Georgicu](http://127.0.0.1:4386/romania/?scene=minimal&artist=Felix%20%26%20Georgicu#recordings) · [Felix & Sakdat & Balaur](http://127.0.0.1:4386/romania/?scene=minimal&artist=Felix%20%26%20Sakdat%20%26%20Balaur#recordings) · [Ferro](http://127.0.0.1:4386/romania/?scene=minimal&artist=Ferro#recordings) · [Fink](http://127.0.0.1:4386/romania/?scene=minimal&artist=Fink#recordings) · [Flavius, Boncalo Denis](http://127.0.0.1:4386/romania/?scene=minimal&artist=Flavius%2C%20Boncalo%20Denis#recordings) · [Fobos Hailey](http://127.0.0.1:4386/romania/?scene=minimal&artist=Fobos%20Hailey#recordings) · [Funk E & Unisson](http://127.0.0.1:4386/romania/?scene=minimal&artist=Funk%20E%20%26%20Unisson#recordings) · [GAAP](http://127.0.0.1:4386/romania/?scene=minimal&artist=GAAP#recordings) · [Gammon, Petitu](http://127.0.0.1:4386/romania/?scene=minimal&artist=Gammon%2C%20Petitu#recordings) · [German Luque](http://127.0.0.1:4386/romania/?scene=minimal&artist=German%20Luque#recordings) · [Golan](http://127.0.0.1:4386/romania/?scene=minimal&artist=Golan#recordings) · [Grace Jones](http://127.0.0.1:4386/romania/?scene=minimal&artist=Grace%20Jones#recordings) · [Gri, Bratias](http://127.0.0.1:4386/romania/?scene=minimal&artist=Gri%2C%20Bratias#recordings) · [He Did](http://127.0.0.1:4386/romania/?scene=minimal&artist=He%20Did#recordings) · [Herodot](http://127.0.0.1:4386/romania/?scene=minimal&artist=Herodot#recordings) · [Hipp](http://127.0.0.1:4386/romania/?scene=minimal&artist=Hipp#recordings) · [Hostox](http://127.0.0.1:4386/romania/?scene=minimal&artist=Hostox#recordings) · [Iar](http://127.0.0.1:4386/romania/?scene=minimal&artist=Iar#recordings) · [incolor](http://127.0.0.1:4386/romania/?scene=minimal&artist=incolor#recordings) · [Jacobo Saavedra, Catalin Cristian](http://127.0.0.1:4386/romania/?scene=minimal&artist=Jacobo%20Saavedra%2C%20Catalin%20Cristian#recordings) · [Jemmi](http://127.0.0.1:4386/romania/?scene=minimal&artist=Jemmi#recordings) · [Jozhy K, libe, Alex Rusu](http://127.0.0.1:4386/romania/?scene=minimal&artist=Jozhy%20K%2C%20libe%2C%20Alex%20Rusu#recordings) · [Juan Ferreyra](http://127.0.0.1:4386/romania/?scene=minimal&artist=Juan%20Ferreyra#recordings) · [Kondo, Carpu](http://127.0.0.1:4386/romania/?scene=minimal&artist=Kondo%2C%20Carpu#recordings) · [Krissz Krossz](http://127.0.0.1:4386/romania/?scene=minimal&artist=Krissz%20Krossz#recordings) · [Kronstadt Impulse](http://127.0.0.1:4386/romania/?scene=minimal&artist=Kronstadt%20Impulse#recordings) · [Lascu feat. Somesan](http://127.0.0.1:4386/romania/?scene=minimal&artist=Lascu%20feat.%20Somesan#recordings) · [Laumee](http://127.0.0.1:4386/romania/?scene=minimal&artist=Laumee#recordings) · [libe, Alex Rusu](http://127.0.0.1:4386/romania/?scene=minimal&artist=libe%2C%20Alex%20Rusu#recordings) · [libe, Skif Tafari](http://127.0.0.1:4386/romania/?scene=minimal&artist=libe%2C%20Skif%20Tafari#recordings) · [Lixir](http://127.0.0.1:4386/romania/?scene=minimal&artist=Lixir#recordings) · [Los Bastoneros](http://127.0.0.1:4386/romania/?scene=minimal&artist=Los%20Bastoneros#recordings) · [Lumieux, Dragutesku](http://127.0.0.1:4386/romania/?scene=minimal&artist=Lumieux%2C%20Dragutesku#recordings) · [Lurre feat. Dragos](http://127.0.0.1:4386/romania/?scene=minimal&artist=Lurre%20feat.%20Dragos#recordings) · [Lurre, Zgaav](http://127.0.0.1:4386/romania/?scene=minimal&artist=Lurre%2C%20Zgaav#recordings) · [Lynaa](http://127.0.0.1:4386/romania/?scene=minimal&artist=Lynaa#recordings) · [Macarie](http://127.0.0.1:4386/romania/?scene=minimal&artist=Macarie#recordings) · [Macarie & Sonohat](http://127.0.0.1:4386/romania/?scene=minimal&artist=Macarie%20%26%20Sonohat#recordings) · [Matei Tulbure](http://127.0.0.1:4386/romania/?scene=minimal&artist=Matei%20Tulbure#recordings) · [Matio](http://127.0.0.1:4386/romania/?scene=minimal&artist=Matio#recordings) · [Men-D](http://127.0.0.1:4386/romania/?scene=minimal&artist=Men-D#recordings) · [Men-D feat. Zamolxis](http://127.0.0.1:4386/romania/?scene=minimal&artist=Men-D%20feat.%20Zamolxis#recordings) · [METAFORER & Boggy](http://127.0.0.1:4386/romania/?scene=minimal&artist=METAFORER%20%26%20Boggy#recordings) · [Mihai Pol & Mera](http://127.0.0.1:4386/romania/?scene=minimal&artist=Mihai%20Pol%20%26%20Mera#recordings) · [Minube](http://127.0.0.1:4386/romania/?scene=minimal&artist=Minube#recordings) · [Mirel](http://127.0.0.1:4386/romania/?scene=minimal&artist=Mirel#recordings) · [Miroloja](http://127.0.0.1:4386/romania/?scene=minimal&artist=Miroloja#recordings) · [MRVN](http://127.0.0.1:4386/romania/?scene=minimal&artist=MRVN#recordings) · [Nasty Boy](http://127.0.0.1:4386/romania/?scene=minimal&artist=Nasty%20Boy#recordings) · [Nice 'N Trick, Patrick Weblin](http://127.0.0.1:4386/romania/?scene=minimal&artist=Nice%20'N%20Trick%2C%20Patrick%20Weblin#recordings) · [Nici Frida](http://127.0.0.1:4386/romania/?scene=minimal&artist=Nici%20Frida#recordings) · [Nima Gorji & Octave](http://127.0.0.1:4386/romania/?scene=minimal&artist=Nima%20Gorji%20%26%20Octave#recordings) · [Nina Soul](http://127.0.0.1:4386/romania/?scene=minimal&artist=Nina%20Soul#recordings) · [Octave & Lucide](http://127.0.0.1:4386/romania/?scene=minimal&artist=Octave%20%26%20Lucide#recordings) · [Octave, libe](http://127.0.0.1:4386/romania/?scene=minimal&artist=Octave%2C%20libe#recordings) · [Opus III](http://127.0.0.1:4386/romania/?scene=minimal&artist=Opus%20III#recordings) · [Origins Of Time](http://127.0.0.1:4386/romania/?scene=minimal&artist=Origins%20Of%20Time#recordings) · [Oros](http://127.0.0.1:4386/romania/?scene=minimal&artist=Oros#recordings) · [Oscar Saliba](http://127.0.0.1:4386/romania/?scene=minimal&artist=Oscar%20Saliba#recordings) · [Petit Batou](http://127.0.0.1:4386/romania/?scene=minimal&artist=Petit%20Batou#recordings) · [Pierre C, Lurre](http://127.0.0.1:4386/romania/?scene=minimal&artist=Pierre%20C%2C%20Lurre#recordings) · [Prichindel](http://127.0.0.1:4386/romania/?scene=minimal&artist=Prichindel#recordings) · [Primărie & Calinie](http://127.0.0.1:4386/romania/?scene=minimal&artist=Prim%C4%83rie%20%26%20Calinie#recordings) · [Primărie, Adrianho](http://127.0.0.1:4386/romania/?scene=minimal&artist=Prim%C4%83rie%2C%20Adrianho#recordings) · [Primărie, Alex Kravitz](http://127.0.0.1:4386/romania/?scene=minimal&artist=Prim%C4%83rie%2C%20Alex%20Kravitz#recordings) · [Primărie, Anaid](http://127.0.0.1:4386/romania/?scene=minimal&artist=Prim%C4%83rie%2C%20Anaid#recordings) · [Primărie, Groove Soundsystem](http://127.0.0.1:4386/romania/?scene=minimal&artist=Prim%C4%83rie%2C%20Groove%20Soundsystem#recordings) · [Primărie, iON](http://127.0.0.1:4386/romania/?scene=minimal&artist=Prim%C4%83rie%2C%20iON#recordings) · [Primărie, Mr.John](http://127.0.0.1:4386/romania/?scene=minimal&artist=Prim%C4%83rie%2C%20Mr.John#recordings) · [Primărie, Souledit](http://127.0.0.1:4386/romania/?scene=minimal&artist=Prim%C4%83rie%2C%20Souledit#recordings) · [Prince](http://127.0.0.1:4386/romania/?scene=minimal&artist=Prince#recordings) · [Rares Romanov](http://127.0.0.1:4386/romania/?scene=minimal&artist=Rares%20Romanov#recordings) · [Reclame](http://127.0.0.1:4386/romania/?scene=minimal&artist=Reclame#recordings) · [Remus](http://127.0.0.1:4386/romania/?scene=minimal&artist=Remus#recordings) · [Rhaff](http://127.0.0.1:4386/romania/?scene=minimal&artist=Rhaff#recordings) · [Riciar Ghir](http://127.0.0.1:4386/romania/?scene=minimal&artist=Riciar%20Ghir#recordings) · [Ritmico](http://127.0.0.1:4386/romania/?scene=minimal&artist=Ritmico#recordings) · [Romenn](http://127.0.0.1:4386/romania/?scene=minimal&artist=Romenn#recordings) · [Rush Arp](http://127.0.0.1:4386/romania/?scene=minimal&artist=Rush%20Arp#recordings) · [Sahau](http://127.0.0.1:4386/romania/?scene=minimal&artist=Sahau#recordings) · [Sakdat & Balaur feat Anaid](http://127.0.0.1:4386/romania/?scene=minimal&artist=Sakdat%20%26%20Balaur%20feat%20Anaid#recordings) · [Sakdat & Balaur ft. Anaid](http://127.0.0.1:4386/romania/?scene=minimal&artist=Sakdat%20%26%20Balaur%20ft.%20Anaid#recordings) · [Sakdat & Tangent](http://127.0.0.1:4386/romania/?scene=minimal&artist=Sakdat%20%26%20Tangent#recordings) · [Sebasstian](http://127.0.0.1:4386/romania/?scene=minimal&artist=Sebasstian#recordings) · [Sepp](http://127.0.0.1:4386/romania/?scene=minimal&artist=Sepp#recordings) · [Sepp & Asenn](http://127.0.0.1:4386/romania/?scene=minimal&artist=Sepp%20%26%20Asenn#recordings) · [Sfetan](http://127.0.0.1:4386/romania/?scene=minimal&artist=Sfetan#recordings) · [Sonohat](http://127.0.0.1:4386/romania/?scene=minimal&artist=Sonohat#recordings) · [South Side (Cristi Cons, MP, Sublee](http://127.0.0.1:4386/romania/?scene=minimal&artist=South%20Side%20(Cristi%20Cons%2C%20MP%2C%20Sublee#recordings) · [SPD, POPIQ](http://127.0.0.1:4386/romania/?scene=minimal&artist=SPD%2C%20POPIQ#recordings) · [Statik](http://127.0.0.1:4386/romania/?scene=minimal&artist=Statik#recordings) · [Statik, Badinule](http://127.0.0.1:4386/romania/?scene=minimal&artist=Statik%2C%20Badinule#recordings) · [Steve (RO)](http://127.0.0.1:4386/romania/?scene=minimal&artist=Steve%20(RO%29#recordings) · [Stiven Escarraga](http://127.0.0.1:4386/romania/?scene=minimal&artist=Stiven%20Escarraga#recordings) · [Tangent & Balaur](http://127.0.0.1:4386/romania/?scene=minimal&artist=Tangent%20%26%20Balaur#recordings) · [Tangent feat. Anaid](http://127.0.0.1:4386/romania/?scene=minimal&artist=Tangent%20feat.%20Anaid#recordings) · [Techu & Ckb](http://127.0.0.1:4386/romania/?scene=minimal&artist=Techu%20%26%20Ckb#recordings) · [The Prodigy](http://127.0.0.1:4386/romania/?scene=minimal&artist=The%20Prodigy#recordings) · [Triptil](http://127.0.0.1:4386/romania/?scene=minimal&artist=Triptil#recordings) · [Unknown](http://127.0.0.1:4386/romania/?scene=minimal&artist=Unknown#recordings) · [Up & Down](http://127.0.0.1:4386/romania/?scene=minimal&artist=Up%20%26%20Down#recordings) · [Vesy](http://127.0.0.1:4386/romania/?scene=minimal&artist=Vesy#recordings) · [VIAR](http://127.0.0.1:4386/romania/?scene=minimal&artist=VIAR#recordings) · [Visha](http://127.0.0.1:4386/romania/?scene=minimal&artist=Visha#recordings) · [Visullucid](http://127.0.0.1:4386/romania/?scene=minimal&artist=Visullucid#recordings) · [Vlad Radu](http://127.0.0.1:4386/romania/?scene=minimal&artist=Vlad%20Radu#recordings) · [VLF, Perpetual](http://127.0.0.1:4386/romania/?scene=minimal&artist=VLF%2C%20Perpetual#recordings) · [X Brazas](http://127.0.0.1:4386/romania/?scene=minimal&artist=X%20Brazas#recordings) · [Zefzeed](http://127.0.0.1:4386/romania/?scene=minimal&artist=Zefzeed#recordings) · [Zemtsov](http://127.0.0.1:4386/romania/?scene=minimal&artist=Zemtsov#recordings) · [Zenniv](http://127.0.0.1:4386/romania/?scene=minimal&artist=Zenniv#recordings)

### Techno

[Ampliphaze](http://127.0.0.1:4386/romania/?scene=techno&artist=Ampliphaze#recordings) · [Anamorph](http://127.0.0.1:4386/romania/?scene=techno&artist=Anamorph#recordings) · [Dave Roket](http://127.0.0.1:4386/romania/?scene=techno&artist=Dave%20Roket#recordings) · [Dragomir & Anamorph](http://127.0.0.1:4386/romania/?scene=techno&artist=Dragomir%20%26%20Anamorph#recordings) · [Dragomir & Asael Weiss](http://127.0.0.1:4386/romania/?scene=techno&artist=Dragomir%20%26%20Asael%20Weiss#recordings) · [Dragomir & Dzma](http://127.0.0.1:4386/romania/?scene=techno&artist=Dragomir%20%26%20Dzma#recordings) · [Dragomir & Fein](http://127.0.0.1:4386/romania/?scene=techno&artist=Dragomir%20%26%20Fein#recordings) · [Dragomir & Firesc](http://127.0.0.1:4386/romania/?scene=techno&artist=Dragomir%20%26%20Firesc#recordings) · [Dragomir & Herck](http://127.0.0.1:4386/romania/?scene=techno&artist=Dragomir%20%26%20Herck#recordings) · [Dragomir & Pitchu (Leecheenii)](http://127.0.0.1:4386/romania/?scene=techno&artist=Dragomir%20%26%20Pitchu%20(Leecheenii%29#recordings) · [Dréa Yang](http://127.0.0.1:4386/romania/?scene=techno&artist=Dr%C3%A9a%20Yang#recordings) · [ErebusSynth23](http://127.0.0.1:4386/romania/?scene=techno&artist=ErebusSynth23#recordings) · [FIT23Hz](http://127.0.0.1:4386/romania/?scene=techno&artist=FIT23Hz#recordings) · [Herck](http://127.0.0.1:4386/romania/?scene=techno&artist=Herck#recordings) · [Ketaman23](http://127.0.0.1:4386/romania/?scene=techno&artist=Ketaman23#recordings) · [KuKilla](http://127.0.0.1:4386/romania/?scene=techno&artist=KuKilla#recordings) · [kvrskpx & kendal555](http://127.0.0.1:4386/romania/?scene=techno&artist=kvrskpx%20%26%20kendal555#recordings) · [madwoman & Dragomir](http://127.0.0.1:4386/romania/?scene=techno&artist=madwoman%20%26%20Dragomir#recordings) · [Maică-ta](http://127.0.0.1:4386/romania/?scene=techno&artist=Maic%C4%83-ta#recordings) · [Marcu Rareș & Fabio Massimo](http://127.0.0.1:4386/romania/?scene=techno&artist=Marcu%20Rare%C8%99%20%26%20Fabio%20Massimo#recordings) · [Megrov featuring Hopsin](http://127.0.0.1:4386/romania/?scene=techno&artist=Megrov%20featuring%20Hopsin#recordings) · [Melodie & Christian Barr](http://127.0.0.1:4386/romania/?scene=techno&artist=Melodie%20%26%20Christian%20Barr#recordings) · [mental REAPER](http://127.0.0.1:4386/romania/?scene=techno&artist=mental%20REAPER#recordings) · [metronom](http://127.0.0.1:4386/romania/?scene=techno&artist=metronom#recordings) · [Olf C. Heln](http://127.0.0.1:4386/romania/?scene=techno&artist=Olf%20C.%20Heln#recordings) · [RaSto](http://127.0.0.1:4386/romania/?scene=techno&artist=RaSto#recordings) · [Sepp](http://127.0.0.1:4386/romania/?scene=techno&artist=Sepp#recordings) · [Solis](http://127.0.0.1:4386/romania/?scene=techno&artist=Solis#recordings) · [TeknoMoe](http://127.0.0.1:4386/romania/?scene=techno&artist=TeknoMoe#recordings)

### Drum & bass, dubstep, jungle & breaks

[A.L.N](http://127.0.0.1:4386/romania/?scene=bass&artist=A.L.N#recordings) · [Alienmade & Kodama](http://127.0.0.1:4386/romania/?scene=bass&artist=Alienmade%20%26%20Kodama#recordings) · [Arket](http://127.0.0.1:4386/romania/?scene=bass&artist=Arket#recordings) · [Balint:z](http://127.0.0.1:4386/romania/?scene=bass&artist=Balint%3Az#recordings) · [Balinteu](http://127.0.0.1:4386/romania/?scene=bass&artist=Balinteu#recordings) · [Beepo](http://127.0.0.1:4386/romania/?scene=bass&artist=Beepo#recordings) · [Blanilla feat Yarra](http://127.0.0.1:4386/romania/?scene=bass&artist=Blanilla%20feat%20Yarra#recordings) · [Blazid](http://127.0.0.1:4386/romania/?scene=bass&artist=Blazid#recordings) · [Bring Me The Horizon](http://127.0.0.1:4386/romania/?scene=bass&artist=Bring%20Me%20The%20Horizon#recordings) · [Byzant At Sunset](http://127.0.0.1:4386/romania/?scene=bass&artist=Byzant%20At%20Sunset#recordings) · [Byzant At Sunset vs. ALBM](http://127.0.0.1:4386/romania/?scene=bass&artist=Byzant%20At%20Sunset%20vs.%20ALBM#recordings) · [Dak & Xeno](http://127.0.0.1:4386/romania/?scene=bass&artist=Dak%20%26%20Xeno#recordings) · [Dak, Xeno](http://127.0.0.1:4386/romania/?scene=bass&artist=Dak%2C%20Xeno#recordings) · [Decibelle](http://127.0.0.1:4386/romania/?scene=bass&artist=Decibelle#recordings) · [Deckstar](http://127.0.0.1:4386/romania/?scene=bass&artist=Deckstar#recordings) · [Deelow](http://127.0.0.1:4386/romania/?scene=bass&artist=Deelow#recordings) · [DJ Simp feat. Îmi Place Să Mănânc](http://127.0.0.1:4386/romania/?scene=bass&artist=DJ%20Simp%20feat.%20%C3%8Emi%20Place%20S%C4%83%20M%C4%83n%C3%A2nc#recordings) · [DJ Simp feat. Martha Tar](http://127.0.0.1:4386/romania/?scene=bass&artist=DJ%20Simp%20feat.%20Martha%20Tar#recordings) · [Doctorul Sinteză](http://127.0.0.1:4386/romania/?scene=bass&artist=Doctorul%20Sintez%C4%83#recordings) · [DubiK](http://127.0.0.1:4386/romania/?scene=bass&artist=DubiK#recordings) · [El Jefe](http://127.0.0.1:4386/romania/?scene=bass&artist=El%20Jefe#recordings) · [Elarith, Xhale & K2](http://127.0.0.1:4386/romania/?scene=bass&artist=Elarith%2C%20Xhale%20%26%20K2#recordings) · [ErebusSynth23](http://127.0.0.1:4386/romania/?scene=bass&artist=ErebusSynth23#recordings) · [Exploit & Optix](http://127.0.0.1:4386/romania/?scene=bass&artist=Exploit%20%26%20Optix#recordings) · [Exploit & Typedef](http://127.0.0.1:4386/romania/?scene=bass&artist=Exploit%20%26%20Typedef#recordings) · [Foals](http://127.0.0.1:4386/romania/?scene=bass&artist=Foals#recordings) · [Frantic](http://127.0.0.1:4386/romania/?scene=bass&artist=Frantic#recordings) · [Freqax](http://127.0.0.1:4386/romania/?scene=bass&artist=Freqax#recordings) · [Freqax & Beepo](http://127.0.0.1:4386/romania/?scene=bass&artist=Freqax%20%26%20Beepo#recordings) · [Freqtactical, Deelow](http://127.0.0.1:4386/romania/?scene=bass&artist=Freqtactical%2C%20Deelow#recordings) · [G Robotel](http://127.0.0.1:4386/romania/?scene=bass&artist=G%20Robotel#recordings) · [Glitchtrip & Barba Mutante](http://127.0.0.1:4386/romania/?scene=bass&artist=Glitchtrip%20%26%20Barba%20Mutante#recordings) · [Glitchtrip, BODIED BY THE BEAT](http://127.0.0.1:4386/romania/?scene=bass&artist=Glitchtrip%2C%20BODIED%20BY%20THE%20BEAT#recordings) · [Golemtek](http://127.0.0.1:4386/romania/?scene=bass&artist=Golemtek#recordings) · [HCMT](http://127.0.0.1:4386/romania/?scene=bass&artist=HCMT#recordings) · [Injektah](http://127.0.0.1:4386/romania/?scene=bass&artist=Injektah#recordings) · [INNA](http://127.0.0.1:4386/romania/?scene=bass&artist=INNA#recordings) · [Jigga](http://127.0.0.1:4386/romania/?scene=bass&artist=Jigga#recordings) · [Jon Jitsu](http://127.0.0.1:4386/romania/?scene=bass&artist=Jon%20Jitsu#recordings) · [K2](http://127.0.0.1:4386/romania/?scene=bass&artist=K2#recordings) · [Kenbro](http://127.0.0.1:4386/romania/?scene=bass&artist=Kenbro#recordings) · [Kenbro, Jigga](http://127.0.0.1:4386/romania/?scene=bass&artist=Kenbro%2C%20Jigga#recordings) · [Kriotek](http://127.0.0.1:4386/romania/?scene=bass&artist=Kriotek#recordings) · [KZM](http://127.0.0.1:4386/romania/?scene=bass&artist=KZM#recordings) · [Martha Tar](http://127.0.0.1:4386/romania/?scene=bass&artist=Martha%20Tar#recordings) · [Mental Chemistry](http://127.0.0.1:4386/romania/?scene=bass&artist=Mental%20Chemistry#recordings) · [Mi-tzu](http://127.0.0.1:4386/romania/?scene=bass&artist=Mi-tzu#recordings) · [Micha Mendel](http://127.0.0.1:4386/romania/?scene=bass&artist=Micha%20Mendel#recordings) · [Mighty Boogie & Quantrussyan](http://127.0.0.1:4386/romania/?scene=bass&artist=Mighty%20Boogie%20%26%20Quantrussyan#recordings) · [MIU, Detour](http://127.0.0.1:4386/romania/?scene=bass&artist=MIU%2C%20Detour#recordings) · [Pietonu](http://127.0.0.1:4386/romania/?scene=bass&artist=Pietonu#recordings) · [Remnant Of Bumbapa](http://127.0.0.1:4386/romania/?scene=bass&artist=Remnant%20Of%20Bumbapa#recordings) · [Ruffie](http://127.0.0.1:4386/romania/?scene=bass&artist=Ruffie#recordings) · [Sequential](http://127.0.0.1:4386/romania/?scene=bass&artist=Sequential#recordings) · [Sequential & Allfreq](http://127.0.0.1:4386/romania/?scene=bass&artist=Sequential%20%26%20Allfreq#recordings) · [Terabyte](http://127.0.0.1:4386/romania/?scene=bass&artist=Terabyte#recordings) · [Tobe:n & dreadmaul](http://127.0.0.1:4386/romania/?scene=bass&artist=Tobe%3An%20%26%20dreadmaul#recordings) · [Treptat & Denis Andreev](http://127.0.0.1:4386/romania/?scene=bass&artist=Treptat%20%26%20Denis%20Andreev#recordings) · [WAAR](http://127.0.0.1:4386/romania/?scene=bass&artist=WAAR#recordings) · [Wardable Music & Leonidass](http://127.0.0.1:4386/romania/?scene=bass&artist=Wardable%20Music%20%26%20Leonidass#recordings) · [XHL & Elarith](http://127.0.0.1:4386/romania/?scene=bass&artist=XHL%20%26%20Elarith#recordings) · [XHL, Dumbo](http://127.0.0.1:4386/romania/?scene=bass&artist=XHL%2C%20Dumbo#recordings) · [XHL, Elarith](http://127.0.0.1:4386/romania/?scene=bass&artist=XHL%2C%20Elarith#recordings) · [Zero'](http://127.0.0.1:4386/romania/?scene=bass&artist=Zero'#recordings)

### Trance & psytrance

[A-mekka](http://127.0.0.1:4386/romania/?scene=psy&artist=A-mekka#recordings) · [Airborn x Starpicker](http://127.0.0.1:4386/romania/?scene=psy&artist=Airborn%20x%20Starpicker#recordings) · [Ajna Vitamin](http://127.0.0.1:4386/romania/?scene=psy&artist=Ajna%20Vitamin#recordings) · [Angry Luna vs Jaratah vs A.U.M. vs Wikileadz](http://127.0.0.1:4386/romania/?scene=psy&artist=Angry%20Luna%20vs%20Jaratah%20vs%20A.U.M.%20vs%20Wikileadz#recordings) · [Apophis x Sethryus](http://127.0.0.1:4386/romania/?scene=psy&artist=Apophis%20x%20Sethryus#recordings) · [Atma](http://127.0.0.1:4386/romania/?scene=psy&artist=Atma#recordings) · [Bogdan Vix & Claudiu Adam](http://127.0.0.1:4386/romania/?scene=psy&artist=Bogdan%20Vix%20%26%20Claudiu%20Adam#recordings) · [Bogdan Vix & KeyPlayer](http://127.0.0.1:4386/romania/?scene=psy&artist=Bogdan%20Vix%20%26%20KeyPlayer#recordings) · [Dj Marika & Dragos Badoi & Angello T.](http://127.0.0.1:4386/romania/?scene=psy&artist=Dj%20Marika%20%26%20Dragos%20Badoi%20%26%20Angello%20T.#recordings) · [E-Mantra & Fiery Dawn](http://127.0.0.1:4386/romania/?scene=psy&artist=E-Mantra%20%26%20Fiery%20Dawn#recordings) · [Freackxy ft. Krazo Williams](http://127.0.0.1:4386/romania/?scene=psy&artist=Freackxy%20ft.%20Krazo%20Williams#recordings) · [Freackxy ft. Kurt-Thee-Inducer](http://127.0.0.1:4386/romania/?scene=psy&artist=Freackxy%20ft.%20Kurt-Thee-Inducer#recordings) · [Jaratah & A.U.M.](http://127.0.0.1:4386/romania/?scene=psy&artist=Jaratah%20%26%20A.U.M.#recordings) · [KaleiDrone](http://127.0.0.1:4386/romania/?scene=psy&artist=KaleiDrone#recordings) · [KZM](http://127.0.0.1:4386/romania/?scene=psy&artist=KZM#recordings) · [Moonpax vs Snatt & Vix](http://127.0.0.1:4386/romania/?scene=psy&artist=Moonpax%20vs%20Snatt%20%26%20Vix#recordings) · [Pneumatix](http://127.0.0.1:4386/romania/?scene=psy&artist=Pneumatix#recordings) · [Reasonandu & E-Mantra](http://127.0.0.1:4386/romania/?scene=psy&artist=Reasonandu%20%26%20E-Mantra#recordings) · [Saranankara](http://127.0.0.1:4386/romania/?scene=psy&artist=Saranankara#recordings) · [Snatt & Vix](http://127.0.0.1:4386/romania/?scene=psy&artist=Snatt%20%26%20Vix#recordings) · [Tzolkin Project vs A.U.M.](http://127.0.0.1:4386/romania/?scene=psy&artist=Tzolkin%20Project%20vs%20A.U.M.#recordings) · [U'Invers](http://127.0.0.1:4386/romania/?scene=psy&artist=U'Invers#recordings)

### Ambient & experimental

[Ancient Core & Atati](http://127.0.0.1:4386/romania/?scene=experimental&artist=Ancient%20Core%20%26%20Atati#recordings) · [Ancient Core & Sufi’s life](http://127.0.0.1:4386/romania/?scene=experimental&artist=Ancient%20Core%20%26%20Sufi%E2%80%99s%20life#recordings) · [Ancient Core & Yestegan chaY](http://127.0.0.1:4386/romania/?scene=experimental&artist=Ancient%20Core%20%26%20Yestegan%20chaY#recordings) · [Ancient Core feat. Irina Mikhailova](http://127.0.0.1:4386/romania/?scene=experimental&artist=Ancient%20Core%20feat.%20Irina%20Mikhailova#recordings) · [BB King, Sonophone](http://127.0.0.1:4386/romania/?scene=experimental&artist=BB%20King%2C%20Sonophone#recordings) · [Blaise](http://127.0.0.1:4386/romania/?scene=experimental&artist=Blaise#recordings) · [bogdana dima & andrei raicu](http://127.0.0.1:4386/romania/?scene=experimental&artist=bogdana%20dima%20%26%20andrei%20raicu#recordings) · [Brushvox vs. Blood On The Dance Floor](http://127.0.0.1:4386/romania/?scene=experimental&artist=Brushvox%20vs.%20Blood%20On%20The%20Dance%20Floor#recordings) · [Brushvox vs. Byzant At Sunset](http://127.0.0.1:4386/romania/?scene=experimental&artist=Brushvox%20vs.%20Byzant%20At%20Sunset#recordings) · [Brushvox vs. Ca$h Out](http://127.0.0.1:4386/romania/?scene=experimental&artist=Brushvox%20vs.%20Ca%24h%20Out#recordings) · [Brushvox vs. Chester French](http://127.0.0.1:4386/romania/?scene=experimental&artist=Brushvox%20vs.%20Chester%20French#recordings) · [Brushvox vs. Chrystian](http://127.0.0.1:4386/romania/?scene=experimental&artist=Brushvox%20vs.%20Chrystian#recordings) · [Brushvox vs. Daniel Bedingfield](http://127.0.0.1:4386/romania/?scene=experimental&artist=Brushvox%20vs.%20Daniel%20Bedingfield#recordings) · [Brushvox vs. Dynasty Electric](http://127.0.0.1:4386/romania/?scene=experimental&artist=Brushvox%20vs.%20Dynasty%20Electric#recordings) · [Brushvox vs. Matisyahu](http://127.0.0.1:4386/romania/?scene=experimental&artist=Brushvox%20vs.%20Matisyahu#recordings) · [Brushvox vs. Serj Tankian](http://127.0.0.1:4386/romania/?scene=experimental&artist=Brushvox%20vs.%20Serj%20Tankian#recordings) · [Byzant At Sunset vs. ALBM](http://127.0.0.1:4386/romania/?scene=experimental&artist=Byzant%20At%20Sunset%20vs.%20ALBM#recordings) · [Byzant At Sunset vs. AssicA](http://127.0.0.1:4386/romania/?scene=experimental&artist=Byzant%20At%20Sunset%20vs.%20AssicA#recordings) · [Byzant At Sunset vs. Bluetrax](http://127.0.0.1:4386/romania/?scene=experimental&artist=Byzant%20At%20Sunset%20vs.%20Bluetrax#recordings) · [Byzant At Sunset vs. Brushvox](http://127.0.0.1:4386/romania/?scene=experimental&artist=Byzant%20At%20Sunset%20vs.%20Brushvox#recordings) · [Byzant At Sunset vs. Johnny Six](http://127.0.0.1:4386/romania/?scene=experimental&artist=Byzant%20At%20Sunset%20vs.%20Johnny%20Six#recordings) · [Byzant At Sunset vs. JohnnySix](http://127.0.0.1:4386/romania/?scene=experimental&artist=Byzant%20At%20Sunset%20vs.%20JohnnySix#recordings) · [Byzant At Sunset vs. Manu](http://127.0.0.1:4386/romania/?scene=experimental&artist=Byzant%20At%20Sunset%20vs.%20Manu#recordings) · [Byzant At Sunset vs. Meecrob](http://127.0.0.1:4386/romania/?scene=experimental&artist=Byzant%20At%20Sunset%20vs.%20Meecrob#recordings) · [Byzant At Sunset vs. Prafu](http://127.0.0.1:4386/romania/?scene=experimental&artist=Byzant%20At%20Sunset%20vs.%20Prafu#recordings) · [Byzant At Sunset vs. Richinmusic](http://127.0.0.1:4386/romania/?scene=experimental&artist=Byzant%20At%20Sunset%20vs.%20Richinmusic#recordings) · [Byzant At Sunset vs. ULTRAGLOW](http://127.0.0.1:4386/romania/?scene=experimental&artist=Byzant%20At%20Sunset%20vs.%20ULTRAGLOW#recordings) · [Carly Simon, Sonophone](http://127.0.0.1:4386/romania/?scene=experimental&artist=Carly%20Simon%2C%20Sonophone#recordings) · [Cosmic Phoenix 23 RMX](http://127.0.0.1:4386/romania/?scene=experimental&artist=Cosmic%20Phoenix%2023%20RMX#recordings) · [d s l x](http://127.0.0.1:4386/romania/?scene=experimental&artist=d%20s%20l%20x#recordings) · [Dani El](http://127.0.0.1:4386/romania/?scene=experimental&artist=Dani%20El#recordings) · [Daniel Dorobanţu & Felix Petrescu](http://127.0.0.1:4386/romania/?scene=experimental&artist=Daniel%20Doroban%C5%A3u%20%26%20Felix%20Petrescu#recordings) · [Datacrashrobot](http://127.0.0.1:4386/romania/?scene=experimental&artist=Datacrashrobot#recordings) · [David Axelrod, Mike James Kirkland, Sonophone](http://127.0.0.1:4386/romania/?scene=experimental&artist=David%20Axelrod%2C%20Mike%20James%20Kirkland%2C%20Sonophone#recordings) · [deathbycoconut](http://127.0.0.1:4386/romania/?scene=experimental&artist=deathbycoconut#recordings) · [Douglas Seegers, Sonophone](http://127.0.0.1:4386/romania/?scene=experimental&artist=Douglas%20Seegers%2C%20Sonophone#recordings) · [Dragoș Andriana](http://127.0.0.1:4386/romania/?scene=experimental&artist=Drago%C8%99%20Andriana#recordings) · [Ewan Hofmann feat. Makunouchi Bento](http://127.0.0.1:4386/romania/?scene=experimental&artist=Ewan%20Hofmann%20feat.%20Makunouchi%20Bento#recordings) · [Floatpoint](http://127.0.0.1:4386/romania/?scene=experimental&artist=Floatpoint#recordings) · [Grune Maar](http://127.0.0.1:4386/romania/?scene=experimental&artist=Grune%20Maar#recordings) · [Kanye West, Sonophone](http://127.0.0.1:4386/romania/?scene=experimental&artist=Kanye%20West%2C%20Sonophone#recordings) · [Lemmy Caution feat. Makunouchi Bento](http://127.0.0.1:4386/romania/?scene=experimental&artist=Lemmy%20Caution%20feat.%20Makunouchi%20Bento#recordings) · [Lili Putana](http://127.0.0.1:4386/romania/?scene=experimental&artist=Lili%20Putana#recordings) · [Makunouchi Bento feat. Dan D, Rannou](http://127.0.0.1:4386/romania/?scene=experimental&artist=Makunouchi%20Bento%20feat.%20Dan%20D%2C%20Rannou#recordings) · [Makunouchi Bento feat. Emma Bader, Ioan Fodor](http://127.0.0.1:4386/romania/?scene=experimental&artist=Makunouchi%20Bento%20feat.%20Emma%20Bader%2C%20Ioan%20Fodor#recordings) · [Makunouchi Bento feat. Lemmy Caution](http://127.0.0.1:4386/romania/?scene=experimental&artist=Makunouchi%20Bento%20feat.%20Lemmy%20Caution#recordings) · [Makunouchi Bento feat. Nagz](http://127.0.0.1:4386/romania/?scene=experimental&artist=Makunouchi%20Bento%20feat.%20Nagz#recordings) · [Makunouchi Bento feat. Silent Strike](http://127.0.0.1:4386/romania/?scene=experimental&artist=Makunouchi%20Bento%20feat.%20Silent%20Strike#recordings) · [Makunouchi Bento feat. Tao](http://127.0.0.1:4386/romania/?scene=experimental&artist=Makunouchi%20Bento%20feat.%20Tao#recordings) · [Makunouchi Bento vs. Ştefan Hruşcă](http://127.0.0.1:4386/romania/?scene=experimental&artist=Makunouchi%20Bento%20vs.%20%C5%9Etefan%20Hru%C5%9Fc%C4%83#recordings) · [Makunouchi Bento x Trompetre](http://127.0.0.1:4386/romania/?scene=experimental&artist=Makunouchi%20Bento%20x%20Trompetre#recordings) · [Mathmatrix](http://127.0.0.1:4386/romania/?scene=experimental&artist=Mathmatrix#recordings) · [Michi](http://127.0.0.1:4386/romania/?scene=experimental&artist=Michi#recordings) · [Micleușanu M.](http://127.0.0.1:4386/romania/?scene=experimental&artist=Micleu%C8%99anu%20M.#recordings) · [Mike James Kirkland, Sonophone](http://127.0.0.1:4386/romania/?scene=experimental&artist=Mike%20James%20Kirkland%2C%20Sonophone#recordings) · [Musume](http://127.0.0.1:4386/romania/?scene=experimental&artist=Musume#recordings) · [Nagz feat. Makunouchi Bento, Selfmademusic, KcG, Kitty Kye](http://127.0.0.1:4386/romania/?scene=experimental&artist=Nagz%20feat.%20Makunouchi%20Bento%2C%20Selfmademusic%2C%20KcG%2C%20Kitty%20Kye#recordings) · [Nancy Sinatra & Lee Hazlewood, Vanilla Fudge, Sonophone](http://127.0.0.1:4386/romania/?scene=experimental&artist=Nancy%20Sinatra%20%26%20Lee%20Hazlewood%2C%20Vanilla%20Fudge%2C%20Sonophone#recordings) · [NAS, Lauryn Hill, Sonophone](http://127.0.0.1:4386/romania/?scene=experimental&artist=NAS%2C%20Lauryn%20Hill%2C%20Sonophone#recordings) · [Os Tincoãs, Nat King Cole, Sonophone](http://127.0.0.1:4386/romania/?scene=experimental&artist=Os%20Tinco%C3%A3s%2C%20Nat%20King%20Cole%2C%20Sonophone#recordings) · [praf stelar feat. ermetic](http://127.0.0.1:4386/romania/?scene=experimental&artist=praf%20stelar%20feat.%20ermetic#recordings) · [Randomform](http://127.0.0.1:4386/romania/?scene=experimental&artist=Randomform#recordings) · [Sade, Sonophone](http://127.0.0.1:4386/romania/?scene=experimental&artist=Sade%2C%20Sonophone#recordings) · [Sonophone, alicia keys](http://127.0.0.1:4386/romania/?scene=experimental&artist=Sonophone%2C%20alicia%20keys#recordings) · [Sonophone, Dionne Warwick](http://127.0.0.1:4386/romania/?scene=experimental&artist=Sonophone%2C%20Dionne%20Warwick#recordings) · [Sonophone, Iamajedy](http://127.0.0.1:4386/romania/?scene=experimental&artist=Sonophone%2C%20Iamajedy#recordings) · [Sonophone, Jhené Aiko](http://127.0.0.1:4386/romania/?scene=experimental&artist=Sonophone%2C%20Jhen%C3%A9%20Aiko#recordings) · [Sonophone, Narada Michael Walden, Kashif](http://127.0.0.1:4386/romania/?scene=experimental&artist=Sonophone%2C%20Narada%20Michael%20Walden%2C%20Kashif#recordings) · [Static Logic](http://127.0.0.1:4386/romania/?scene=experimental&artist=Static%20Logic#recordings) · [Syntax](http://127.0.0.1:4386/romania/?scene=experimental&artist=Syntax#recordings) · [Tao](http://127.0.0.1:4386/romania/?scene=experimental&artist=Tao#recordings) · [Tauusk](http://127.0.0.1:4386/romania/?scene=experimental&artist=Tauusk#recordings) · [The Doors, Ray Manzarek, Jim Morrison, Sonophone](http://127.0.0.1:4386/romania/?scene=experimental&artist=The%20Doors%2C%20Ray%20Manzarek%2C%20Jim%20Morrison%2C%20Sonophone#recordings) · [Timo Vollbrecht vs. Brushvox](http://127.0.0.1:4386/romania/?scene=experimental&artist=Timo%20Vollbrecht%20vs.%20Brushvox#recordings) · [Traian Cherecheș](http://127.0.0.1:4386/romania/?scene=experimental&artist=Traian%20Chereche%C8%99#recordings) · [UBURGRUND](http://127.0.0.1:4386/romania/?scene=experimental&artist=UBURGRUND#recordings) · [Vosto & Bongitta](http://127.0.0.1:4386/romania/?scene=experimental&artist=Vosto%20%26%20Bongitta#recordings) · [Vosto & Misanthropix](http://127.0.0.1:4386/romania/?scene=experimental&artist=Vosto%20%26%20Misanthropix#recordings) · [Vosto & Polemic Heart](http://127.0.0.1:4386/romania/?scene=experimental&artist=Vosto%20%26%20Polemic%20Heart#recordings) · [Vuemorph](http://127.0.0.1:4386/romania/?scene=experimental&artist=Vuemorph#recordings)

### Hip-hop

[Baboi feat. Cosmin Arsene](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Baboi%20feat.%20Cosmin%20Arsene#recordings) · [Băieți Cuminți & Alex Bittman & Anton Munteanu](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=B%C4%83ie%C8%9Bi%20Cumin%C8%9Bi%20%26%20Alex%20Bittman%20%26%20Anton%20Munteanu#recordings) · [Băieți Cuminți ft Andrei Tiganu](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=B%C4%83ie%C8%9Bi%20Cumin%C8%9Bi%20ft%20Andrei%20Tiganu#recordings) · [Băieți Cuminți ft KTKLYSM & Alex Bittman](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=B%C4%83ie%C8%9Bi%20Cumin%C8%9Bi%20ft%20KTKLYSM%20%26%20Alex%20Bittman#recordings) · [Băieți Cuminți ft Sosu, Anton Munteanu & Kief](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=B%C4%83ie%C8%9Bi%20Cumin%C8%9Bi%20ft%20Sosu%2C%20Anton%20Munteanu%20%26%20Kief#recordings) · [BENi ft Sosu](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=BENi%20ft%20Sosu#recordings) · [Cătălin](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=C%C4%83t%C4%83lin#recordings) · [Clano & Upceak feat. Dino](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Clano%20%26%20Upceak%20feat.%20Dino#recordings) · [Dascalu x Motanu'](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Dascalu%20x%20Motanu'#recordings) · [Doda ft. ShortyG](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Doda%20ft.%20ShortyG#recordings) · [Electric Brother & George Vlad](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Electric%20Brother%20%26%20George%20Vlad#recordings) · [Esosu & Anton Munteanu](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Esosu%20%26%20Anton%20Munteanu#recordings) · [Esosu x Anton Munteanu x Per Tu](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Esosu%20x%20Anton%20Munteanu%20x%20Per%20Tu#recordings) · [Esosu x Per Tu x Anton Munteanu](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Esosu%20x%20Per%20Tu%20x%20Anton%20Munteanu#recordings) · [Gojira & Planet H feat. Kazi Ploae](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Gojira%20%26%20Planet%20H%20feat.%20Kazi%20Ploae#recordings) · [INPU](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=INPU#recordings) · [Keri & Nimeni Altu’ & Omar Corbu](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Keri%20%26%20Nimeni%20Altu%E2%80%99%20%26%20Omar%20Corbu#recordings) · [Maică-ta](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Maic%C4%83-ta#recordings) · [Montana Beats](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Montana%20Beats#recordings) · [Nedeanu](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nedeanu#recordings) · [Nimeni Altu’ & Ombladon & Dj Faibo X](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20%26%20Ombladon%20%26%20Dj%20Faibo%20X#recordings) · [Nimeni Altu’ feat. 1 Oarecare](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%201%20Oarecare#recordings) · [Nimeni Altu’ feat. AFO & Sagace & Bean Mc](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20AFO%20%26%20Sagace%20%26%20Bean%20Mc#recordings) · [Nimeni Altu’ feat. axes](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20axes#recordings) · [Nimeni Altu’ feat. Butch, Ortega](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Butch%2C%20Ortega#recordings) · [Nimeni Altu’ feat. Cedry2k, Dj FaiboX](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Cedry2k%2C%20Dj%20FaiboX#recordings) · [Nimeni Altu’ feat. Cedry2k, Jupiter](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Cedry2k%2C%20Jupiter#recordings) · [Nimeni Altu’ feat. Cheloo](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Cheloo#recordings) · [Nimeni Altu’ feat. Cristyz, Megiddo](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Cristyz%2C%20Megiddo#recordings) · [Nimeni Altu’ feat. Dedey & Butch](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Dedey%20%26%20Butch#recordings) · [Nimeni Altu’ feat. Dismas](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Dismas#recordings) · [Nimeni Altu’ feat. DJ ALBU](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20DJ%20ALBU#recordings) · [Nimeni Altu’ feat. Dj Undoo, Ortega](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Dj%20Undoo%2C%20Ortega#recordings) · [Nimeni Altu’ feat. Dspekt & Raven](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Dspekt%20%26%20Raven#recordings) · [Nimeni Altu’ feat. Keri](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Keri#recordings) · [Nimeni Altu’ feat. Keri & Butch & Dj Dox](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Keri%20%26%20Butch%20%26%20Dj%20Dox#recordings) · [Nimeni Altu’ feat. Keri & Butch & Praetor & Vali Umbra](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Keri%20%26%20Butch%20%26%20Praetor%20%26%20Vali%20Umbra#recordings) · [Nimeni Altu’ feat. Keri & Butch, Dedey & DJ Undoo](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Keri%20%26%20Butch%2C%20Dedey%20%26%20DJ%20Undoo#recordings) · [Nimeni Altu’ feat. Keri & Dedey](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Keri%20%26%20Dedey#recordings) · [Nimeni Altu’ feat. Keri & Dedey, Butch & Freakadadisk](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Keri%20%26%20Dedey%2C%20Butch%20%26%20Freakadadisk#recordings) · [Nimeni Altu’ feat. Keri & Vali Umbră](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Keri%20%26%20Vali%20Umbr%C4%83#recordings) · [Nimeni Altu’ feat. Laura Dinu](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Laura%20Dinu#recordings) · [Nimeni Altu’ feat. lesakaramon](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20lesakaramon#recordings) · [Nimeni Altu’ feat. nvmnd & romaN](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20nvmnd%20%26%20romaN#recordings) · [Nimeni Altu’ feat. Ombladon](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Ombladon#recordings) · [Nimeni Altu’ feat. Paraziţii, Anonim, Griffo, Anexa1](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Parazi%C5%A3ii%2C%20Anonim%2C%20Griffo%2C%20Anexa1#recordings) · [Nimeni Altu’ feat. Ponovorodjen & Dj Sic13th](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Ponovorodjen%20%26%20Dj%20Sic13th#recordings) · [Nimeni Altu’ feat. Sisu](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Sisu#recordings) · [Nimeni Altu’ feat. Subsemnatu](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Subsemnatu#recordings) · [Nimeni Altu’ feat. Underman & Dj Undoo](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Underman%20%26%20Dj%20Undoo#recordings) · [Nimeni Altu’ feat. Ura De Dupa Ușa](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Ura%20De%20Dupa%20U%C8%99a#recordings) · [Nimeni Altu’ feat. USM & Atacuri de Panică](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20USM%20%26%20Atacuri%20de%20Panic%C4%83#recordings) · [Nimeni Altu’ feat. Veritasaga](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Nimeni%20Altu%E2%80%99%20feat.%20Veritasaga#recordings) · [romaN & EGRIS](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=romaN%20%26%20EGRIS#recordings) · [romaN feat. DJ AL*BU](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=romaN%20feat.%20DJ%20AL*BU#recordings) · [romaN si Citizen X](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=romaN%20si%20Citizen%20X#recordings) · [romaN x EGRIS](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=romaN%20x%20EGRIS#recordings) · [romaN x Gogan](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=romaN%20x%20Gogan#recordings) · [romaN x nvmnd x Nimeni Altu’](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=romaN%20x%20nvmnd%20x%20Nimeni%20Altu%E2%80%99#recordings) · [ShortyG & J. Bac](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=ShortyG%20%26%20J.%20Bac#recordings) · [Underfly feat. Quantum Drive](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Underfly%20feat.%20Quantum%20Drive#recordings) · [Upceak feat. Andrey](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Upceak%20feat.%20Andrey#recordings) · [Upceak feat. Anya](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Upceak%20feat.%20Anya#recordings) · [Upceak feat. Clano](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Upceak%20feat.%20Clano#recordings) · [Upceak feat. Clano & Arya](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Upceak%20feat.%20Clano%20%26%20Arya#recordings) · [Upceak feat. Miriam](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Upceak%20feat.%20Miriam#recordings) · [Upceak feat. Nora](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Upceak%20feat.%20Nora#recordings) · [Upceak feat. Yany](http://127.0.0.1:4386/romania/?scene=hip-hop&artist=Upceak%20feat.%20Yany#recordings)

### Dub & reggae

[Algiers & Zach de la Rocha](http://127.0.0.1:4386/romania/?scene=dub&artist=Algiers%20%26%20Zach%20de%20la%20Rocha#recordings) · [Alina Dumitrescu & OBEAH](http://127.0.0.1:4386/romania/?scene=dub&artist=Alina%20Dumitrescu%20%26%20OBEAH#recordings) · [Ancient Core](http://127.0.0.1:4386/romania/?scene=dub&artist=Ancient%20Core#recordings) · [Austin James](http://127.0.0.1:4386/romania/?scene=dub&artist=Austin%20James#recordings) · [Cătălin Lungu](http://127.0.0.1:4386/romania/?scene=dub&artist=C%C4%83t%C4%83lin%20Lungu#recordings) · [Crowd Control, Rodion GA & Lil Obeah, Petru Birladeanu](http://127.0.0.1:4386/romania/?scene=dub&artist=Crowd%20Control%2C%20Rodion%20GA%20%26%20Lil%20Obeah%2C%20Petru%20Birladeanu#recordings) · [Dark Angel](http://127.0.0.1:4386/romania/?scene=dub&artist=Dark%20Angel#recordings) · [David Ness & OBEAH](http://127.0.0.1:4386/romania/?scene=dub&artist=David%20Ness%20%26%20OBEAH#recordings) · [David Ness & OBEAH & Marius Costache](http://127.0.0.1:4386/romania/?scene=dub&artist=David%20Ness%20%26%20OBEAH%20%26%20Marius%20Costache#recordings) · [Dubmatix & Rasta Reuben Meet Lil Obeah, Marius Costache](http://127.0.0.1:4386/romania/?scene=dub&artist=Dubmatix%20%26%20Rasta%20Reuben%20Meet%20Lil%20Obeah%2C%20Marius%20Costache#recordings) · [DUBMATIX x OBEAH x Marius Costache](http://127.0.0.1:4386/romania/?scene=dub&artist=DUBMATIX%20x%20OBEAH%20x%20Marius%20Costache#recordings) · [Dvoyce](http://127.0.0.1:4386/romania/?scene=dub&artist=Dvoyce#recordings) · [El Negro feat. Ras Dawa](http://127.0.0.1:4386/romania/?scene=dub&artist=El%20Negro%20feat.%20Ras%20Dawa#recordings) · [Extra Kool, SATYRE & TIME, Obeah](http://127.0.0.1:4386/romania/?scene=dub&artist=Extra%20Kool%2C%20SATYRE%20%26%20TIME%2C%20Obeah#recordings) · [Extra Kool, SATYRE & TIME, Obeah, Petru Birladeanu](http://127.0.0.1:4386/romania/?scene=dub&artist=Extra%20Kool%2C%20SATYRE%20%26%20TIME%2C%20Obeah%2C%20Petru%20Birladeanu#recordings) · [General Trix & Max RubaDub](http://127.0.0.1:4386/romania/?scene=dub&artist=General%20Trix%20%26%20Max%20RubaDub#recordings) · [General Trix & Mr. Benn](http://127.0.0.1:4386/romania/?scene=dub&artist=General%20Trix%20%26%20Mr.%20Benn#recordings) · [La Banda Chuska Meets Obeah, Petru Birladeanu](http://127.0.0.1:4386/romania/?scene=dub&artist=La%20Banda%20Chuska%20Meets%20Obeah%2C%20Petru%20Birladeanu#recordings) · [Lil Obeah & Ana-Maria Irimia, Marius Costache](http://127.0.0.1:4386/romania/?scene=dub&artist=Lil%20Obeah%20%26%20Ana-Maria%20Irimia%2C%20Marius%20Costache#recordings) · [Lil Obeah & Marius Costache, The Mirror](http://127.0.0.1:4386/romania/?scene=dub&artist=Lil%20Obeah%20%26%20Marius%20Costache%2C%20The%20Mirror#recordings) · [Lil Obeah Meets Marius Costache, Constanța Vlad Velcov](http://127.0.0.1:4386/romania/?scene=dub&artist=Lil%20Obeah%20Meets%20Marius%20Costache%2C%20Constan%C8%9Ba%20Vlad%20Velcov#recordings) · [Lil Obeah Meets Transglobal Underground, Cristiana Bucureci](http://127.0.0.1:4386/romania/?scene=dub&artist=Lil%20Obeah%20Meets%20Transglobal%20Underground%2C%20Cristiana%20Bucureci#recordings) · [Lil Obeah, Time, Extra Kool](http://127.0.0.1:4386/romania/?scene=dub&artist=Lil%20Obeah%2C%20Time%2C%20Extra%20Kool#recordings) · [Mark Stewart & OBEAH & Petru Birladeanu & Marius Costache](http://127.0.0.1:4386/romania/?scene=dub&artist=Mark%20Stewart%20%26%20OBEAH%20%26%20Petru%20Birladeanu%20%26%20Marius%20Costache#recordings) · [Micah Shemaiah](http://127.0.0.1:4386/romania/?scene=dub&artist=Micah%20Shemaiah#recordings) · [Missah & Weedo](http://127.0.0.1:4386/romania/?scene=dub&artist=Missah%20%26%20Weedo#recordings) · [OBEAH & David Ness](http://127.0.0.1:4386/romania/?scene=dub&artist=OBEAH%20%26%20David%20Ness#recordings) · [OBEAH & David Ness & Petru Bîrlădeanu](http://127.0.0.1:4386/romania/?scene=dub&artist=OBEAH%20%26%20David%20Ness%20%26%20Petru%20B%C3%AErl%C4%83deanu#recordings) · [OBEAH & David Ness & Xqui](http://127.0.0.1:4386/romania/?scene=dub&artist=OBEAH%20%26%20David%20Ness%20%26%20Xqui#recordings) · [OBEAH & Marius Costache & Voodoo Slinky](http://127.0.0.1:4386/romania/?scene=dub&artist=OBEAH%20%26%20Marius%20Costache%20%26%20Voodoo%20Slinky#recordings) · [OBEAH & Peter Harris & Fritz Caitlin](http://127.0.0.1:4386/romania/?scene=dub&artist=OBEAH%20%26%20Peter%20Harris%20%26%20Fritz%20Caitlin#recordings) · [OBEAH & Petru Birladeanu](http://127.0.0.1:4386/romania/?scene=dub&artist=OBEAH%20%26%20Petru%20Birladeanu#recordings) · [OBEAH & THE GRIMIES aka Extra Kool & Time & David Ness & Petru Birladeanu](http://127.0.0.1:4386/romania/?scene=dub&artist=OBEAH%20%26%20THE%20GRIMIES%20aka%20Extra%20Kool%20%26%20Time%20%26%20David%20Ness%20%26%20Petru%20Birladeanu#recordings) · [OBEAH & THE GRIMIES aka Extra Kool & Time & Petru Birladeanu](http://127.0.0.1:4386/romania/?scene=dub&artist=OBEAH%20%26%20THE%20GRIMIES%20aka%20Extra%20Kool%20%26%20Time%20%26%20Petru%20Birladeanu#recordings) · [OBEAH & THE GRIMIES aka Extra Kool & Time & SATYRE & Petru Birladeanu](http://127.0.0.1:4386/romania/?scene=dub&artist=OBEAH%20%26%20THE%20GRIMIES%20aka%20Extra%20Kool%20%26%20Time%20%26%20SATYRE%20%26%20Petru%20Birladeanu#recordings) · [OBEAH & XQUI](http://127.0.0.1:4386/romania/?scene=dub&artist=OBEAH%20%26%20XQUI#recordings) · [Obeah, Extra Kool, Time, Petru Birladeanu](http://127.0.0.1:4386/romania/?scene=dub&artist=Obeah%2C%20Extra%20Kool%2C%20Time%2C%20Petru%20Birladeanu#recordings) · [Obeah, Petru Birladeanu, Catalin Lungu](http://127.0.0.1:4386/romania/?scene=dub&artist=Obeah%2C%20Petru%20Birladeanu%2C%20Catalin%20Lungu#recordings) · [Peter Youthman](http://127.0.0.1:4386/romania/?scene=dub&artist=Peter%20Youthman#recordings) · [Shabbos Ranks Meets Lil Obeah, Marius Costache](http://127.0.0.1:4386/romania/?scene=dub&artist=Shabbos%20Ranks%20Meets%20Lil%20Obeah%2C%20Marius%20Costache#recordings) · [Simple Rattigan](http://127.0.0.1:4386/romania/?scene=dub&artist=Simple%20Rattigan#recordings) · [Tenor Youthman](http://127.0.0.1:4386/romania/?scene=dub&artist=Tenor%20Youthman#recordings) · [The Membranes Meets Obeah, Petru Birladeanu](http://127.0.0.1:4386/romania/?scene=dub&artist=The%20Membranes%20Meets%20Obeah%2C%20Petru%20Birladeanu#recordings) · [Tonto Addi](http://127.0.0.1:4386/romania/?scene=dub&artist=Tonto%20Addi#recordings) · [Xqui & OBEAH](http://127.0.0.1:4386/romania/?scene=dub&artist=Xqui%20%26%20OBEAH#recordings) · [XQUI & OBEAH](http://127.0.0.1:4386/romania/?scene=dub&artist=XQUI%20%26%20OBEAH#recordings) · [Ziggi Recado](http://127.0.0.1:4386/romania/?scene=dub&artist=Ziggi%20Recado#recordings) · [Zoolook Meets Obeah & Marius Costache](http://127.0.0.1:4386/romania/?scene=dub&artist=Zoolook%20Meets%20Obeah%20%26%20Marius%20Costache#recordings)

### Punk & hardcore

[AWWO](http://127.0.0.1:4386/romania/?scene=punk&artist=AWWO#recordings) · [E.M.I.L. feat. Butch](http://127.0.0.1:4386/romania/?scene=punk&artist=E.M.I.L.%20feat.%20Butch#recordings) · [E.M.I.L. feat. Butch & Aliosha](http://127.0.0.1:4386/romania/?scene=punk&artist=E.M.I.L.%20feat.%20Butch%20%26%20Aliosha#recordings) · [E.M.I.L. feat. Ell](http://127.0.0.1:4386/romania/?scene=punk&artist=E.M.I.L.%20feat.%20Ell#recordings) · [machedon & Displaced](http://127.0.0.1:4386/romania/?scene=punk&artist=machedon%20%26%20Displaced#recordings) · [machedon & Mădălina Rotaru](http://127.0.0.1:4386/romania/?scene=punk&artist=machedon%20%26%20M%C4%83d%C4%83lina%20Rotaru#recordings) · [Mr. Panksament feat. Oedip Piaf](http://127.0.0.1:4386/romania/?scene=punk&artist=Mr.%20Pan%5Bk%5Dsament%20feat.%20Oedip%20Piaf#recordings) · [Terror Art](http://127.0.0.1:4386/romania/?scene=punk&artist=Terror%20Art#recordings)

### Metal

[Blutrină](http://127.0.0.1:4386/romania/?scene=heavy&artist=Blutrin%C4%83#recordings) · [Cadavrul](http://127.0.0.1:4386/romania/?scene=heavy&artist=Cadavrul#recordings) · [Dirty Shirt & Georgij Makazaria](http://127.0.0.1:4386/romania/?scene=heavy&artist=Dirty%20Shirt%20%26%20Georgij%20Makazaria#recordings) · [Dirty Shirt feat. Ian Anderson & Voltaj Academy Choir](http://127.0.0.1:4386/romania/?scene=heavy&artist=Dirty%20Shirt%20feat.%20Ian%20Anderson%20%26%20Voltaj%20Academy%20Choir#recordings) · [E-an-na & Alexandra Bucur](http://127.0.0.1:4386/romania/?scene=heavy&artist=E-an-na%20%26%20Alexandra%20Bucur#recordings) · [E-an-na & Alexandra Căpitănescu](http://127.0.0.1:4386/romania/?scene=heavy&artist=E-an-na%20%26%20Alexandra%20C%C4%83pit%C4%83nescu#recordings) · [E-an-na & HVNDS](http://127.0.0.1:4386/romania/?scene=heavy&artist=E-an-na%20%26%20HVNDS#recordings) · [Eye of Solitude](http://127.0.0.1:4386/romania/?scene=heavy&artist=Eye%20of%20Solitude#recordings) · [GOD](http://127.0.0.1:4386/romania/?scene=heavy&artist=GOD#recordings) · [Harmasar](http://127.0.0.1:4386/romania/?scene=heavy&artist=Harmasar#recordings) · [Ka Gaia An](http://127.0.0.1:4386/romania/?scene=heavy&artist=Ka%20Gaia%20An#recordings) · [Loudrage](http://127.0.0.1:4386/romania/?scene=heavy&artist=Loudrage#recordings) · [Negură Bunget](http://127.0.0.1:4386/romania/?scene=heavy&artist=Negur%C4%83%20Bunget#recordings) · [Spiritual Ravishment](http://127.0.0.1:4386/romania/?scene=heavy&artist=Spiritual%20Ravishment#recordings) · [Starkiller](http://127.0.0.1:4386/romania/?scene=heavy&artist=Starkiller#recordings) · [Syn Ze Sase Tri](http://127.0.0.1:4386/romania/?scene=heavy&artist=Syn%20Ze%20Sase%20Tri#recordings) · [Valerinne & Mytrip](http://127.0.0.1:4386/romania/?scene=heavy&artist=Valerinne%20%26%20Mytrip#recordings) · [VANDAAL feat. GREPY](http://127.0.0.1:4386/romania/?scene=heavy&artist=VANDAAL%20feat.%20GREPY#recordings) · [WarChant](http://127.0.0.1:4386/romania/?scene=heavy&artist=WarChant#recordings) · [White Walls](http://127.0.0.1:4386/romania/?scene=heavy&artist=White%20Walls#recordings)

### Independent rock & pop

[Alone at Parties & Adame Wolf](http://127.0.0.1:4386/romania/?scene=indie&artist=Alone%20at%20Parties%20%26%20Adame%20Wolf#recordings) · [Alone at Parties & Desi Latinova](http://127.0.0.1:4386/romania/?scene=indie&artist=Alone%20at%20Parties%20%26%20Desi%20Latinova#recordings) · [Amalgam](http://127.0.0.1:4386/romania/?scene=indie&artist=Amalgam#recordings) · [Anton Munteanu](http://127.0.0.1:4386/romania/?scene=indie&artist=Anton%20Munteanu#recordings) · [Anton Munteanu ❌ Martha Tar](http://127.0.0.1:4386/romania/?scene=indie&artist=Anton%20Munteanu%20%E2%9D%8C%20Martha%20Tar#recordings) · [Băieți Cuminți](http://127.0.0.1:4386/romania/?scene=indie&artist=B%C4%83ie%C8%9Bi%20Cumin%C8%9Bi#recordings) · [D'Jurj](http://127.0.0.1:4386/romania/?scene=indie&artist=D'Jurj#recordings) · [Dara](http://127.0.0.1:4386/romania/?scene=indie&artist=Dara#recordings) · [Dor Mărunt](http://127.0.0.1:4386/romania/?scene=indie&artist=Dor%20M%C4%83runt#recordings) · [Esosu](http://127.0.0.1:4386/romania/?scene=indie&artist=Esosu#recordings) · [Litera 1](http://127.0.0.1:4386/romania/?scene=indie&artist=Litera%201#recordings) · [Mercedes Band](http://127.0.0.1:4386/romania/?scene=indie&artist=Mercedes%20Band#recordings) · [Mere](http://127.0.0.1:4386/romania/?scene=indie&artist=Mere#recordings) · [Mimoza feat Esosu](http://127.0.0.1:4386/romania/?scene=indie&artist=Mimoza%20feat%20Esosu#recordings) · [Mimoza ft. Sosu](http://127.0.0.1:4386/romania/?scene=indie&artist=Mimoza%20ft.%20Sosu#recordings) · [N.O.R.](http://127.0.0.1:4386/romania/?scene=indie&artist=N.O.R.#recordings) · [Nouă Ani Lumină](http://127.0.0.1:4386/romania/?scene=indie&artist=Nou%C4%83%20Ani%20Lumin%C4%83#recordings) · [Red Light Dristor](http://127.0.0.1:4386/romania/?scene=indie&artist=Red%20Light%20Dristor#recordings) · [RusT](http://127.0.0.1:4386/romania/?scene=indie&artist=RusT#recordings) · [Sosu](http://127.0.0.1:4386/romania/?scene=indie&artist=Sosu#recordings) · [Temple Invisible & Gemini Brothers](http://127.0.0.1:4386/romania/?scene=indie&artist=Temple%20Invisible%20%26%20Gemini%20Brothers#recordings) · [The Kryptonite Sparks](http://127.0.0.1:4386/romania/?scene=indie&artist=The%20Kryptonite%20Sparks#recordings)

### Jazz & improvisation

[Bucharest Jazz Orchestra](http://127.0.0.1:4386/romania/?scene=jazz&artist=Bucharest%20Jazz%20Orchestra#recordings) · [Dréa Yang](http://127.0.0.1:4386/romania/?scene=jazz&artist=Dr%C3%A9a%20Yang#recordings) · [Lucian Ban, John Surman & Mat Maneri](http://127.0.0.1:4386/romania/?scene=jazz&artist=Lucian%20Ban%2C%20John%20Surman%20%26%20Mat%20Maneri#recordings)

### Folk, lăutărească & manele

[dunkelbunt & Fanfare Ciocărlia](http://127.0.0.1:4386/romania/?scene=roots&artist=%5Bdunkelbunt%5D%20%26%20Fanfare%20Cioc%C4%83rlia#recordings) · [Alex Bittman](http://127.0.0.1:4386/romania/?scene=roots&artist=Alex%20Bittman#recordings) · [Ancuta Anghel](http://127.0.0.1:4386/romania/?scene=roots&artist=Ancuta%20Anghel#recordings) · [BOMBARDIOR ❌ EURO TATY](http://127.0.0.1:4386/romania/?scene=roots&artist=BOMBARDIOR%20%E2%9D%8C%20EURO%20TATY#recordings) · [Corina Sîrghi](http://127.0.0.1:4386/romania/?scene=roots&artist=Corina%20S%C3%AErghi#recordings) · [Costică Scarlat & Nicolae Feraru](http://127.0.0.1:4386/romania/?scene=roots&artist=Costic%C4%83%20Scarlat%20%26%20Nicolae%20Feraru#recordings) · [Fanfare Ciocărlia & dunkelbunt & RAF Camora](http://127.0.0.1:4386/romania/?scene=roots&artist=Fanfare%20Cioc%C4%83rlia%20%26%20%5Bdunkelbunt%5D%20%26%20RAF%20Camora#recordings) · [Fanfare Ciocărlia & Dan Armeanca](http://127.0.0.1:4386/romania/?scene=roots&artist=Fanfare%20Cioc%C4%83rlia%20%26%20Dan%20Armeanca#recordings) · [Fanfare Ciocărlia & Florentina Sandu](http://127.0.0.1:4386/romania/?scene=roots&artist=Fanfare%20Cioc%C4%83rlia%20%26%20Florentina%20Sandu#recordings) · [Fanfare Ciocărlia & Jony Iliev](http://127.0.0.1:4386/romania/?scene=roots&artist=Fanfare%20Cioc%C4%83rlia%20%26%20Jony%20Iliev#recordings) · [Fanfare Ciocărlia & Ljiljane Butler](http://127.0.0.1:4386/romania/?scene=roots&artist=Fanfare%20Cioc%C4%83rlia%20%26%20Ljiljane%20Butler#recordings) · [Fanfare Ciocărlia & Mitsou](http://127.0.0.1:4386/romania/?scene=roots&artist=Fanfare%20Cioc%C4%83rlia%20%26%20Mitsou#recordings) · [Fanfare Ciocărlia & Mitsou & Florentina Sandu](http://127.0.0.1:4386/romania/?scene=roots&artist=Fanfare%20Cioc%C4%83rlia%20%26%20Mitsou%20%26%20Florentina%20Sandu#recordings) · [Fanfare Ciocărlia feat. Iulian Canaf](http://127.0.0.1:4386/romania/?scene=roots&artist=Fanfare%20Cioc%C4%83rlia%20feat.%20Iulian%20Canaf#recordings) · [Fanfare Ciocărlia feat. Socalled](http://127.0.0.1:4386/romania/?scene=roots&artist=Fanfare%20Cioc%C4%83rlia%20feat.%20Socalled#recordings) · [Florentina si Petre Giurgi](http://127.0.0.1:4386/romania/?scene=roots&artist=Florentina%20si%20Petre%20Giurgi#recordings) · [Formația Aburiții ft NANY](http://127.0.0.1:4386/romania/?scene=roots&artist=Forma%C8%9Bia%20Aburi%C8%9Bii%20ft%20NANY#recordings) · [Formația Albatros x Steven Roho x Gabriella](http://127.0.0.1:4386/romania/?scene=roots&artist=Forma%C8%9Bia%20Albatros%20x%20Steven%20Roho%20x%20Gabriella#recordings) · [FRAGA x NANY](http://127.0.0.1:4386/romania/?scene=roots&artist=FRAGA%20x%20NANY#recordings) · [Ilca Lepăduș](http://127.0.0.1:4386/romania/?scene=roots&artist=Ilca%20Lep%C4%83du%C8%99#recordings) · [Joker DLP](http://127.0.0.1:4386/romania/?scene=roots&artist=Joker%20DLP#recordings) · [Mara de la Timișoara](http://127.0.0.1:4386/romania/?scene=roots&artist=Mara%20de%20la%20Timi%C8%99oara#recordings) · [Mara de la Timișoara & Alex Bittman & Bombardior](http://127.0.0.1:4386/romania/?scene=roots&artist=Mara%20de%20la%20Timi%C8%99oara%20%26%20Alex%20Bittman%20%26%20Bombardior#recordings) · [Marcel Râmba](http://127.0.0.1:4386/romania/?scene=roots&artist=Marcel%20R%C3%A2mba#recordings) · [Maria si Gabriel Arba](http://127.0.0.1:4386/romania/?scene=roots&artist=Maria%20si%20Gabriel%20Arba#recordings) · [Matteo](http://127.0.0.1:4386/romania/?scene=roots&artist=Matteo#recordings) · [NANY](http://127.0.0.1:4386/romania/?scene=roots&artist=NANY#recordings) · [Pancirel Constandache](http://127.0.0.1:4386/romania/?scene=roots&artist=Pancirel%20Constandache#recordings) · [Suce Fraga](http://127.0.0.1:4386/romania/?scene=roots&artist=Suce%20Fraga#recordings) · [Taraf de Caliu](http://127.0.0.1:4386/romania/?scene=roots&artist=Taraf%20de%20Caliu#recordings)

## Checked artist pages

| Artist | Scene | Releases checked | Need track review |
| --- | --- | ---: | ---: |
| [4KC](https://patrucapace.bandcamp.com/music) | Punk & hardcore | 2 / 2 | 0 |
| [7th SENSE](https://7thsenseee.bandcamp.com/music) | Jazz & improvisation | 4 / 4 | 0 |
| [Ada Kaleh](https://adakaleh.bandcamp.com/music) | Techno | 23 / 23 | 1 |
| [Adam's Nest](https://adamsnest.bandcamp.com/music) | Independent rock & pop | 5 / 5 | 0 |
| [Adi Szasz](https://adiszasz.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 9 / 9 | 0 |
| [Adi Ursu](https://adiursu.bandcamp.com/music) | Independent rock & pop | 7 / 7 | 0 |
| [AFO](https://afomusic.bandcamp.com/music) | Hip-hop | 7 / 7 | 0 |
| [Aievea](https://aievea.bandcamp.com/music) | Jazz & improvisation | 1 / 1 | 0 |
| [Alba Ecstasy](https://albaecstasy.bandcamp.com/music) | Ambient & experimental | 149 / 154 | 10 |
| [ALEERA](https://aleeravampira.bandcamp.com/music) | Independent rock & pop | 3 / 3 | 0 |
| [Alex Rusu](https://alexmarian.bandcamp.com/music) | Romanian minimal & house | 66 / 66 | 0 |
| [Alexandrina](https://alexandrina.bandcamp.com/music) | Independent rock & pop | 12 / 12 | 0 |
| [Altlut](https://altlut.bandcamp.com/music) | Metal | 2 / 2 | 0 |
| [Am Fost La Munte Și Mi-a Plăcut](https://aflmsmp.bandcamp.com/music) | Independent rock & pop | 7 / 7 | 0 |
| [Amalgam](https://aamalgam.bandcamp.com/music) | Independent rock & pop | 1 / 1 | 0 |
| [An Theos](https://antheos.bandcamp.com/music) | Metal | 4 / 4 | 0 |
| [Ancient Core](https://ancientcore.bandcamp.com/music) | Ambient & experimental | 36 / 36 | 0 |
| [Andrei C](https://andreic1.bandcamp.com/music) | Romanian minimal & house | 24 / 24 | 0 |
| [Andrei Rublev](https://andreirublev.bandcamp.com/music) | Techno | 6 / 6 | 0 |
| [andreiclv](https://andreiclv.bandcamp.com/music) | Romanian minimal & house | 5 / 5 | 0 |
| [Angello T.](https://angellot.bandcamp.com/music) | Trance & psytrance | 4 / 4 | 0 |
| [ANGER DOSE](https://angerdose.bandcamp.com/music) | Punk & hardcore | 3 / 3 | 0 |
| [Anton Pann Ensemble](https://antonpann.bandcamp.com/music) | Folk, lăutărească & manele | 12 / 12 | 0 |
| [Anxiety Disorder](https://anxietydisorderband.bandcamp.com/music) | Metal | 3 / 3 | 0 |
| [Arapu](https://arapu.bandcamp.com/music) | Romanian minimal & house | 69 / 69 | 0 |
| [Arapu & Gescu](https://arapugescu.bandcamp.com/music) | Romanian minimal & house | 20 / 20 | 0 |
| [Arcus Trio](https://arcustrio.bandcamp.com/music) | Jazz & improvisation | 1 / 1 | 0 |
| [Argatu’](https://argatu.bandcamp.com/music) | Folk, lăutărească & manele | 17 / 17 | 0 |
| [ARM](https://a-r-m.bandcamp.com/music) | Ambient & experimental | 3 / 3 | 0 |
| [As'teka Nahuatl](https://asteka-nahuatl.bandcamp.com/music) | Free tekno, hardcore & sound systems | 29 / 29 | 0 |
| [Ashaena](https://ashaena.bandcamp.com/music) | Metal | 2 / 2 | 0 |
| [Avoid Humanity](https://avoidhumanity.bandcamp.com/music) | Metal | 4 / 4 | 0 |
| [Baboi](https://baboi.bandcamp.com/music) | Hip-hop | 6 / 6 | 0 |
| [BABY ELVIS](https://babyelvis.bandcamp.com/music) | Punk & hardcore | 11 / 11 | 0 |
| [Balkan Taksim](https://balkantaksim.bandcamp.com/music) | Folk, lăutărească & manele | 14 / 14 | 0 |
| [Balkanamera JazzQ](https://balkanamerajazzq.bandcamp.com/music) | Jazz & improvisation | 2 / 2 | 0 |
| [Barac](https://barac.bandcamp.com/music) | Romanian minimal & house | 61 / 61 | 0 |
| [Barter](https://barter.bandcamp.com/music) | Independent rock & pop | 14 / 14 | 0 |
| [Bass & Riddim Workshop](https://bassriddimworkshop.bandcamp.com/music) | Dub & reggae | 10 / 10 | 0 |
| [Bexu](https://bexu.bandcamp.com/music) | Romanian minimal & house | 73 / 73 | 0 |
| [Black Water](https://blackwaterbv.bandcamp.com/music) | Independent rock & pop | 8 / 8 | 0 |
| [BLAZIN’23](https://blazin23ro.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 7 / 7 | 0 |
| [Boală](https://boala.bandcamp.com/music) | Hip-hop | 1 / 1 | 0 |
| [Bogdanescu](https://bogdanescu.bandcamp.com/music) | Romanian minimal & house | 11 / 11 | 0 |
| [Bucium](https://buciumromania.bandcamp.com/music) | Folk, lăutărească & manele | 10 / 10 | 0 |
| [Bucovina](https://bucovina.bandcamp.com/music) | Metal | 9 / 9 | 0 |
| [byron](https://byron.bandcamp.com/music) | Independent rock & pop | 13 / 13 | 0 |
| [Cap De Craniu](https://capdecraniu.bandcamp.com/music) | Metal | 4 / 4 | 0 |
| [Cardinal](https://cardinal-band.bandcamp.com/music) | Independent rock & pop | 6 / 6 | 0 |
| [Chirilic](https://chirilic.bandcamp.com/music) | Romanian minimal & house | 10 / 10 | 0 |
| [Church of Cthulhu](https://churchofcthulhu.bandcamp.com/music) | Metal | 21 / 21 | 0 |
| [CLGR](https://clgr.bandcamp.com/music) | Romanian minimal & house | 6 / 6 | 0 |
| [Colonist pe Lună](https://colonistpeluna.bandcamp.com/music) | Independent rock & pop | 1 / 1 | 0 |
| [Constratti](https://constratti.bandcamp.com/music) | Romanian minimal & house | 36 / 36 | 0 |
| [Corina Sîrghi](https://corinasirghi.bandcamp.com/music) | Folk, lăutărească & manele | 0 / 1 | 0 |
| [Coron](https://coron.bandcamp.com/music) | Metal | 3 / 3 | 0 |
| [Cosmin TRG](https://cosmintrg.bandcamp.com/music) | Techno | 29 / 29 | 0 |
| [Costin Rp](https://costinrp.bandcamp.com/music) | Romanian minimal & house | 38 / 38 | 0 |
| [Cricha](https://cricha.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 6 / 6 | 0 |
| [CRIMENA](https://crimena.bandcamp.com/music) | Metal | 1 / 1 | 0 |
| [CRUMBLE](https://crumblethrashmetal.bandcamp.com/music) | Metal | 6 / 6 | 0 |
| [cyupercah](https://cyupercah.bandcamp.com/music) | Hip-hop | 4 / 4 | 0 |
| [D.E.N.I.S.](https://denis-denis-denis.bandcamp.com/music) | Punk & hardcore | 16 / 16 | 0 |
| [D'Jurj](https://djurj.bandcamp.com/music) | Independent rock & pop | 1 / 1 | 0 |
| [Dalek](https://dalek-hc.bandcamp.com/music) | Free tekno, hardcore & sound systems | 4 / 4 | 0 |
| [DAN](https://dan14.bandcamp.com/music) | Techno | 7 / 7 | 0 |
| [Dascalu](https://dascalu.bandcamp.com/music) | Hip-hop | 6 / 6 | 0 |
| [Dave Roket](https://daveroket23.bandcamp.com/music) | Free tekno, hardcore & sound systems | 7 / 7 | 0 |
| [Davian](https://davianro.bandcamp.com/music) | Romanian minimal & house | 3 / 3 | 0 |
| [Davinci Girl](https://davincigirl.bandcamp.com/music) | Folk, lăutărească & manele | 6 / 6 | 0 |
| [Deep Technique](https://deeptechnique.bandcamp.com/music) | Trance & psytrance | 28 / 28 | 0 |
| [Deepsect](https://deepsect.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 12 / 12 | 5 |
| [Demoted](https://demotedro.bandcamp.com/music) | Metal | 6 / 6 | 0 |
| [Denom Reget](https://denomreget.bandcamp.com/music) | Hip-hop | 38 / 38 | 0 |
| [Descend into Despair](https://descendintodespairdoom.bandcamp.com/music) | Metal | 5 / 5 | 0 |
| [Desculț pe Lună](https://descultpeluna.bandcamp.com/music) | Independent rock & pop | 8 / 8 | 0 |
| [DigiModz](https://digimodz.bandcamp.com/music) | Free tekno, hardcore & sound systems | 5 / 5 | 0 |
| [Din Brad](https://din-brad.bandcamp.com/music) | Folk, lăutărească & manele | 1 / 1 | 0 |
| [Dinu](https://dinu1.bandcamp.com/music) | Techno | 13 / 13 | 0 |
| [Direkt](https://direkt.bandcamp.com/music) | Romanian minimal & house | 89 / 89 | 0 |
| [Dirty Shirt](https://dirtyshirt.bandcamp.com/music) | Metal | 17 / 17 | 0 |
| [diximus & the Space Nebula](https://diximus-and-thespacenebula.bandcamp.com/music) | Jazz & improvisation | 1 / 1 | 0 |
| [DOMINO](https://dominosibiu.bandcamp.com/music) | Independent rock & pop | 3 / 3 | 0 |
| [DOOMNEZEU](https://doomnezeu.bandcamp.com/music) | Metal | 14 / 14 | 0 |
| [Dordeduh](https://dordeduh.bandcamp.com/music) | Metal | 8 / 8 | 0 |
| [Double T Productions](https://doubletproductions.bandcamp.com/music) | Hip-hop | 1 / 1 | 0 |
| [Dragomir](https://dragomir.bandcamp.com/music) | Techno | 54 / 54 | 0 |
| [Dréa Yang](https://greensunflowa.bandcamp.com/music) | Free tekno, hardcore & sound systems | 13 / 13 | 0 |
| [DRONISIE Răsăriteanul](https://dronisierasariteanul.bandcamp.com/music) | Ambient & experimental | 16 / 16 | 0 |
| [E-an-na](https://e-an-na.bandcamp.com/music) | Metal | 47 / 47 | 0 |
| [E-Mantra](https://e-mantra.bandcamp.com/music) | Trance & psytrance | 70 / 70 | 0 |
| [Eduard Bănulescu](https://eduardbanulescu.bandcamp.com/music) | Independent rock & pop | 52 / 52 | 0 |
| [eklipse](https://eklipse-music.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 11 / 11 | 0 |
| [Electric Brother](https://electricbrother.bandcamp.com/music) | Hip-hop | 14 / 14 | 0 |
| [EMA](https://emaromania.bandcamp.com/music) | Hip-hop | 9 / 9 | 0 |
| [Enevel](https://enevel.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 7 / 7 | 0 |
| [Eter Num](https://eternum.bandcamp.com/music) | Free tekno, hardcore & sound systems | 4 / 4 | 0 |
| [EVE+POL](https://evepluspol.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 8 / 8 | 0 |
| [Ex Animus](https://exanimus.bandcamp.com/music) | Metal | 2 / 2 | 0 |
| [Exit Oz](https://exitoz.bandcamp.com/music) | Jazz & improvisation | 1 / 1 | 0 |
| [Eyedrops](https://eyedropsband.bandcamp.com/music) | Independent rock & pop | 7 / 7 | 0 |
| [Fabiano Beats](https://fabiano.bandcamp.com/music) | Hip-hop | 15 / 15 | 0 |
| [Fanfare Ciocărlia](https://fanfareciocarlia.bandcamp.com/music) | Folk, lăutărească & manele | 20 / 20 | 0 |
| [Faunlet](https://faunlet.bandcamp.com/music) | Independent rock & pop | 9 / 9 | 0 |
| [Felix](https://rofelix.bandcamp.com/music) | Romanian minimal & house | 31 / 31 | 0 |
| [Fjord](https://fjordro.bandcamp.com/music) | Independent rock & pop | 5 / 5 | 0 |
| [Flaming Skies](https://flamingskies.bandcamp.com/music) | Metal | 4 / 4 | 0 |
| [Flatsharks](https://flatsharks.bandcamp.com/music) | Jazz & improvisation | 2 / 2 | 0 |
| [Freackxy](https://freackxy.bandcamp.com/music) | Trance & psytrance | 47 / 47 | 0 |
| [Gabriel Slick, RoboCrafting Material](https://gabrielslickrobocraftingmaterial.bandcamp.com/music) | Ambient & experimental | 1 / 1 | 0 |
| [Gammon](https://gammonro.bandcamp.com/music) | Romanian minimal & house | 17 / 17 | 0 |
| [Gani](https://ganiofficial.bandcamp.com/music) | Hip-hop | 9 / 9 | 0 |
| [Garaj Subteran](https://garajsubteran.bandcamp.com/music) | Hip-hop | 2 / 2 | 0 |
| [George Heerd](https://heerd.bandcamp.com/music) | Romanian minimal & house | 12 / 12 | 0 |
| [George Pandrea](https://georgepandrea.bandcamp.com/music) | Hip-hop | 33 / 33 | 0 |
| [Gift of Grave](https://giftofgrave.bandcamp.com/music) | Metal | 2 / 2 | 0 |
| [GolemTek_23](https://golemtek23.bandcamp.com/music) | Free tekno, hardcore & sound systems | 1 / 1 | 0 |
| [Gradient](https://gradient0.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 23 / 23 | 0 |
| [Green Prophet](https://greenprophet.bandcamp.com/music) | Metal | 8 / 8 | 0 |
| [Green Shepherd](https://greenshepherdro.bandcamp.com/music) | Independent rock & pop | 6 / 6 | 0 |
| [Gri](https://noisuntemgri.bandcamp.com/music) | Metal | 4 / 4 | 0 |
| [GROBIAN](https://grobian1.bandcamp.com/music) | Ambient & experimental | 10 / 10 | 2 |
| [Grohot](https://grohot.bandcamp.com/music) | Metal | 4 / 4 | 0 |
| [Hanu’ cu Bragă](https://hanucubraga.bandcamp.com/music) | Folk, lăutărească & manele | 7 / 7 | 0 |
| [Hathor](https://hathor.bandcamp.com/music) | Metal | 2 / 2 | 0 |
| [Hiperdiya](https://hiperdiya.bandcamp.com/music) | Free tekno, hardcore & sound systems | 2 / 2 | 0 |
| [HIRAETH](https://hiraethiasi.bandcamp.com/music) | Metal | 12 / 12 | 0 |
| [Holy Motors](https://holymotors.bandcamp.com/music) | Independent rock & pop | 6 / 6 | 0 |
| [iarba Fiarelor](https://iarbafiarelor.bandcamp.com/music) | Independent rock & pop | 9 / 9 | 0 |
| [iarna](https://iarna707.bandcamp.com/music) | Ambient & experimental | 1 / 1 | 0 |
| [Immemorial](https://immhc.bandcamp.com/music) | Punk & hardcore | 5 / 5 | 0 |
| [Ineffable](https://ineffableband.bandcamp.com/music) | Jazz & improvisation | 8 / 8 | 0 |
| [Inia Dinia](https://iniadinia.bandcamp.com/music) | Ambient & experimental | 5 / 5 | 0 |
| [INTERITUS DEI](https://interitusdeiofficial.bandcamp.com/music) | Metal | 8 / 8 | 0 |
| [Ion din Dorobanți](https://iondindorobanti.bandcamp.com/music) | Folk, lăutărească & manele | 1 / 1 | 0 |
| [Iordache](https://iordache.bandcamp.com/music) | Jazz & improvisation | 18 / 18 | 0 |
| [IORGA](https://iorgamusic.bandcamp.com/music) | Folk, lăutărească & manele | 10 / 10 | 0 |
| [iwzu](https://iwzu.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 2 / 2 | 0 |
| [Jack of all Trades](https://jackofalltradesro.bandcamp.com/music) | Independent rock & pop | 2 / 2 | 0 |
| [JazzyBIT](https://jazzybit.bandcamp.com/music) | Jazz & improvisation | 3 / 3 | 0 |
| [junkyard](https://junkyard4000.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 3 / 3 | 0 |
| [Just Another Lie](https://justanotherlie.bandcamp.com/music) | Punk & hardcore | 3 / 3 | 0 |
| [Klarius](https://klarius.bandcamp.com/music) | Romanian minimal & house | 25 / 25 | 0 |
| [krmzn](https://krmzn.bandcamp.com/music) | Hip-hop | 3 / 3 | 0 |
| [Kubrick](https://kubrickarts.bandcamp.com/music) | Techno | 17 / 17 | 0 |
| [kvrskpx](https://kvrskpx.bandcamp.com/music) | Techno | 23 / 23 | 0 |
| [KZM](https://kzm-barbarcrew.bandcamp.com/music) | Free tekno, hardcore & sound systems | 20 / 20 | 0 |
| [Laichici](https://laichici.bandcamp.com/music) | Hip-hop | 1 / 1 | 0 |
| [Lascu](https://lascumusic.bandcamp.com/music) | Romanian minimal & house | 112 / 112 | 0 |
| [Laurent Fourbeur](https://laurentfourbeur.bandcamp.com/music) | Techno | 78 / 78 | 0 |
| [Lilū](https://lilumusic8.bandcamp.com/music) | Free tekno, hardcore & sound systems | 15 / 15 | 0 |
| [Linear Disorder](https://lineardisorder.bandcamp.com/music) | Metal | 3 / 3 | 0 |
| [LionRiddims](https://lionriddims.bandcamp.com/music) | Dub & reggae | 29 / 29 | 0 |
| [Lizz/Deepdifuzz](https://lizz1.bandcamp.com/music) | Ambient & experimental | 21 / 21 | 0 |
| [Los Pogos](https://lospogos.bandcamp.com/music) | Punk & hardcore | 1 / 1 | 0 |
| [Lurre](https://lurre.bandcamp.com/music) | Romanian minimal & house | 20 / 20 | 0 |
| [Macanache](https://macanacheinterzis.bandcamp.com/music) | Hip-hop | 12 / 12 | 0 |
| [machedon](https://machedon.bandcamp.com/music) | Punk & hardcore | 5 / 5 | 0 |
| [MadmatiK](https://madmatik.bandcamp.com/music) | Free tekno, hardcore & sound systems | 40 / 40 | 0 |
| [Magazinu' 51](https://magazinu51.bandcamp.com/music) | Punk & hardcore | 3 / 3 | 0 |
| [Mahala Rai Banda](https://mahalaraibanda.bandcamp.com/music) | Dub & reggae | 4 / 4 | 0 |
| [Makunouchi Bento](https://makunouchibento.bandcamp.com/music) | Ambient & experimental | 59 / 59 | 0 |
| [Marcu Rareș](https://marcurares.bandcamp.com/music) | Techno | 39 / 39 | 0 |
| [mathei](https://mathei.bandcamp.com/music) | Romanian minimal & house | 4 / 4 | 0 |
| [Megrov](https://megrov.bandcamp.com/music) | Techno | 45 / 45 | 1 |
| [Melodie](https://melodie.bandcamp.com/music) | Techno | 11 / 11 | 0 |
| [Melting Dice](https://meltingdice.bandcamp.com/music) | Independent rock & pop | 10 / 10 | 0 |
| [mental REAPER](https://mentalreaper.bandcamp.com/music) | Free tekno, hardcore & sound systems | 9 / 9 | 0 |
| [Microlab](https://microlab.bandcamp.com/music) | Romanian minimal & house | 2 / 2 | 0 |
| [middlefinger](https://middlefinger-band.bandcamp.com/music) | Independent rock & pop | 10 / 10 | 0 |
| [Mihai Popoviciu](https://mihaipopoviciu1.bandcamp.com/music) | Romanian minimal & house | 14 / 14 | 0 |
| [Mihigh](https://mihigh.bandcamp.com/music) | Romanian minimal & house | 11 / 11 | 0 |
| [MINDTHEGAP Trio](https://mindthegaptrio.bandcamp.com/music) | Jazz & improvisation | 7 / 7 | 0 |
| [Mock Surprise](https://mocksurprise.bandcamp.com/music) | Independent rock & pop | 8 / 8 | 0 |
| [Monokrom](https://monokrommnk.bandcamp.com/music) | Punk & hardcore | 2 / 2 | 0 |
| [Montana Romania](https://montanaromania.bandcamp.com/music) | Hip-hop | 125 / 125 | 0 |
| [Mr. Levy](https://mrlevy.bandcamp.com/music) | Dub & reggae | 2 / 2 | 0 |
| [Mr. Panksament](https://mrpanksament.bandcamp.com/music) | Punk & hardcore | 25 / 25 | 0 |
| [mrsch](https://mrsch.bandcamp.com/music) | Techno | 94 / 94 | 0 |
| [Necesar](https://necesar.bandcamp.com/music) | Hip-hop | 6 / 6 | 0 |
| [Negru Vodă](https://negruvoda.bandcamp.com/music) | Metal | 3 / 3 | 0 |
| [negru.w](https://negruw.bandcamp.com/music) | Romanian minimal & house | 19 / 19 | 0 |
| [Negura Bunget](https://negurabunget.bandcamp.com/music) | Metal | 5 / 5 | 0 |
| [Nelu Lazar](https://nelulazar.bandcamp.com/music) | Folk, lăutărească & manele | 14 / 14 | 0 |
| [Neolux](https://neoluxmusic.bandcamp.com/music) | Free tekno, hardcore & sound systems | 20 / 20 | 0 |
| [NeuroN KiLLa](https://neuronkillarecordings.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 57 / 57 | 0 |
| [NICULA](https://nicularo.bandcamp.com/music) | Romanian minimal & house | 8 / 8 | 0 |
| [Nightmarion](https://nightmarion5.bandcamp.com/music) | Metal | 2 / 2 | 0 |
| [niko](https://nikof.bandcamp.com/music) | Techno | 7 / 7 | 0 |
| [Nimeni Altu’](https://sociopatrecords.bandcamp.com/music) | Hip-hop | 27 / 27 | 0 |
| [NișaNișei](https://nisacearcane.bandcamp.com/music) | Hip-hop | 11 / 11 | 0 |
| [Nu Zau](https://nuzau.bandcamp.com/music) | Romanian minimal & house | 28 / 28 | 0 |
| [OBEAH](https://lilobeah.bandcamp.com/music) | Dub & reggae | 67 / 67 | 0 |
| [om la lună](https://omlaluna.bandcamp.com/music) | Independent rock & pop | 7 / 7 | 0 |
| [Omu Gnom](https://omugnom.bandcamp.com/music) | Hip-hop | 13 / 13 | 0 |
| [Omul Spîn](https://omulspin.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 4 / 4 | 0 |
| [One Lion](https://onelion.bandcamp.com/music) | Dub & reggae | 6 / 6 | 0 |
| [Onea Catalin](https://oneacatalin.bandcamp.com/music) | Techno | 15 / 15 | 0 |
| [ophrakter](https://ophrakter.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 13 / 13 | 0 |
| [Orkid](https://orkid4.bandcamp.com/music) | Independent rock & pop | 12 / 12 | 0 |
| [Ovidiu Zimcea](https://zimcea.bandcamp.com/music) | Ambient & experimental | 15 / 15 | 0 |
| [Pantam Dance & Zeyla Tomlyn](https://pantamandzeyla.bandcamp.com/music) | Folk, lăutărească & manele | 5 / 5 | 0 |
| [Pavilionul 32](https://pavilionul32.bandcamp.com/music) | Punk & hardcore | 6 / 6 | 0 |
| [Pâenil Era](https://paenil-era.bandcamp.com/music) | Metal | 7 / 7 | 0 |
| [Petitu](https://petitu.bandcamp.com/music) | Romanian minimal & house | 4 / 4 | 0 |
| [Petre Ionutescu](https://petreionutescu.bandcamp.com/music) | Jazz & improvisation | 7 / 7 | 0 |
| [Pinholes](https://pinholesro.bandcamp.com/music) | Independent rock & pop | 14 / 14 | 0 |
| [Pleistoros](https://pleistorosofficial.bandcamp.com/music) | Metal | 2 / 2 | 0 |
| [Pneumatix](https://pneumatix.bandcamp.com/music) | Free tekno, hardcore & sound systems | 121 / 121 | 0 |
| [Priku](https://priku.bandcamp.com/music) | Romanian minimal & house | 19 / 19 | 0 |
| [Prohod](https://prohod.bandcamp.com/music) | Metal | 6 / 6 | 0 |
| [ProtonKid](https://protonkid.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 15 / 15 | 0 |
| [prycwrn](https://prycwrn.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 27 / 27 | 0 |
| [psychologram](https://psyh.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 14 / 14 | 0 |
| [Purple Caravan](https://purplecaravan.bandcamp.com/music) | Independent rock & pop | 4 / 4 | 0 |
| [Quadra](https://quadra1.bandcamp.com/music) | Punk & hardcore | 2 / 2 | 0 |
| [r.hitect](https://rhitect.bandcamp.com/music) | Romanian minimal & house | 4 / 4 | 0 |
| [Radio Progress](https://radioprogress.bandcamp.com/music) | Independent rock & pop | 3 / 3 | 0 |
| [Raltz](https://raltz.bandcamp.com/music) | Romanian minimal & house | 71 / 71 | 0 |
| [Răzvan Florescu Quartet](https://razvanflorescuquartet.bandcamp.com/music) | Jazz & improvisation | 3 / 3 | 0 |
| [Relative](https://relativeband.bandcamp.com/music) | Metal | 5 / 5 | 0 |
| [Releveu](https://releveu.bandcamp.com/music) | Hip-hop | 6 / 6 | 0 |
| [remus](https://remusmusic.bandcamp.com/music) | Romanian minimal & house | 10 / 10 | 0 |
| [Retrodict](https://retrodict.bandcamp.com/music) | Ambient & experimental | 4 / 4 | 0 |
| [Reverse The Moment](https://reversethemoment.bandcamp.com/music) | Metal | 9 / 9 | 0 |
| [RIDEy](https://ridey.bandcamp.com/music) | Free tekno, hardcore & sound systems | 23 / 23 | 0 |
| [RIN](https://rinro.bandcamp.com/music) | Techno | 8 / 8 | 0 |
| [Riot Monk](https://riotmonkofficial.bandcamp.com/music) | Independent rock & pop | 9 / 9 | 0 |
| [Robert David](https://robertdavid1.bandcamp.com/music) | Romanian minimal & house | 11 / 11 | 1 |
| [Robert Ostan](https://ostan.bandcamp.com/music) | Techno | 112 / 112 | 0 |
| [Rockabella](https://rockabella.bandcamp.com/music) | Independent rock & pop | 7 / 7 | 0 |
| [Rodion G.A.](https://rodionga.bandcamp.com/music) | Ambient & experimental | 2 / 2 | 0 |
| [romaN](https://romanecredinciosu.bandcamp.com/music) | Hip-hop | 28 / 28 | 0 |
| [Romell Alaman](https://romellalaman.bandcamp.com/music) | Folk, lăutărească & manele | 2 / 2 | 0 |
| [Rotheads](https://rotheads.bandcamp.com/music) | Metal | 6 / 6 | 0 |
| [Rumore](https://ilrumore.bandcamp.com/music) | Ambient & experimental | 5 / 5 | 0 |
| [RusT](https://rustbucharest24.bandcamp.com/music) | Independent rock & pop | 1 / 1 | 0 |
| [San Mitch](https://sanmitch.bandcamp.com/music) | Independent rock & pop | 19 / 19 | 0 |
| [Saryn](https://saryn1.bandcamp.com/music) | Metal | 2 / 2 | 0 |
| [SCARBA](https://scarba.bandcamp.com/music) | Folk, lăutărească & manele | 18 / 18 | 0 |
| [Sebastian Spanache Trio](https://sebastianspanachetrio.bandcamp.com/music) | Jazz & improvisation | 3 / 3 | 0 |
| [Sentiment](https://sentimentsentimentsentiment.bandcamp.com/music) | Techno | 17 / 17 | 0 |
| [Separation Device](https://separationdevice.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 2 / 2 | 0 |
| [SEROTONE](https://serotoneofficial.bandcamp.com/music) | Hip-hop | 3 / 3 | 0 |
| [Shinbu](https://shinbu.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 26 / 26 | 0 |
| [Shojo](https://shojoo.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 12 / 12 | 0 |
| [Silent Strike](https://silentstrike.bandcamp.com/music) | Hip-hop | 17 / 17 | 0 |
| [SLAPPER](https://slapper-music.bandcamp.com/music) | Trance & psytrance | 54 / 54 | 0 |
| [SLICER](https://slicer.bandcamp.com/music) | Punk & hardcore | 3 / 3 | 0 |
| [Solis](https://solisastronautkru.bandcamp.com/music) | Free tekno, hardcore & sound systems | 10 / 10 | 0 |
| [Somngreu](https://somngreu.bandcamp.com/music) | Ambient & experimental | 1 / 1 | 0 |
| [Sonatic](https://sonatic.bandcamp.com/music) | Independent rock & pop | 6 / 6 | 0 |
| [Sonophone](https://sonophone.bandcamp.com/music) | Ambient & experimental | 47 / 47 | 0 |
| [Soundblade](https://soundblade.bandcamp.com/music) | Metal | 11 / 11 | 0 |
| [SPAIMA](https://spaima.bandcamp.com/music) | Punk & hardcore | 1 / 1 | 0 |
| [Spurcaciune](https://spurcaciune.bandcamp.com/music) | Metal | 4 / 4 | 0 |
| [SPURCAT](https://spurcat.bandcamp.com/music) | Punk & hardcore | 1 / 1 | 0 |
| [Starkiller](https://starkiller99.bandcamp.com/music) | Metal | 1 / 1 | 0 |
| [Stefan Panea](https://stefanpanea.bandcamp.com/music) | Ambient & experimental | 8 / 8 | 0 |
| [subtil](https://subtil.bandcamp.com/music) | Romanian minimal & house | 31 / 31 | 0 |
| [Suburbia11](https://suburbia11.bandcamp.com/music) | Punk & hardcore | 3 / 3 | 0 |
| [Symphress](https://symphress.bandcamp.com/music) | Metal | 17 / 17 | 0 |
| [Syprian](https://syprian.bandcamp.com/music) | Trance & psytrance | 9 / 9 | 0 |
| [Taiga Dream](https://taigadream.bandcamp.com/music) | Metal | 4 / 4 | 0 |
| [TAINE](https://taine.bandcamp.com/music) | Metal | 6 / 6 | 0 |
| [Take No More](https://tnmcrew.bandcamp.com/music) | Punk & hardcore | 2 / 2 | 0 |
| [Taraf de Caliu](https://tarafdecaliu.bandcamp.com/music) | Folk, lăutărească & manele | 1 / 1 | 0 |
| [Taraf de Haïdouks](https://tarafdehadouks.bandcamp.com/music) | Folk, lăutărească & manele | 8 / 8 | 0 |
| [TDRL](https://tdrl.bandcamp.com/music) | Hip-hop | 18 / 18 | 0 |
| [Techu](https://techu.bandcamp.com/music) | Romanian minimal & house | 11 / 11 | 0 |
| [Temple Invisible](https://templeinvisible.bandcamp.com/music) | Independent rock & pop | 10 / 10 | 0 |
| [The Ambientalist](https://theambientalist.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 206 / 206 | 0 |
| [The Ghost Of 3.13](https://theghostof313.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 21 / 21 | 0 |
| [The Glass Fish](https://theglassfish.bandcamp.com/music) | Independent rock & pop | 3 / 3 | 0 |
| [Three Lices and A Molly](https://threelicesandamolly.bandcamp.com/music) | Independent rock & pop | 6 / 6 | 0 |
| [Tibi Pin](https://tibipin.bandcamp.com/music) | Hip-hop | 4 / 4 | 0 |
| [Tomcat](https://alextomcat.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 26 / 26 | 0 |
| [Tot Răul Spre Bine](https://totraulsprebine.bandcamp.com/music) | Hip-hop | 3 / 3 | 0 |
| [Toy Machines](https://toymachines.bandcamp.com/music) | Independent rock & pop | 1 / 1 | 0 |
| [TRAUM](https://traumband.bandcamp.com/music) | Punk & hardcore | 4 / 4 | 0 |
| [Trei Parale](https://treiparale.bandcamp.com/music) | Folk, lăutărească & manele | 3 / 3 | 0 |
| [Treptat](https://treptat.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 25 / 25 | 0 |
| [TrollTekk](https://trolltekk.bandcamp.com/music) | Free tekno, hardcore & sound systems | 2 / 2 | 0 |
| [Underfly](https://underfly.bandcamp.com/music) | Hip-hop | 8 / 8 | 0 |
| [Ungolianth](https://weareung0lianth.bandcamp.com/music) | Metal | 2 / 2 | 0 |
| [uniforma](https://uniforma.bandcamp.com/music) | Punk & hardcore | 6 / 6 | 0 |
| [Utopus](https://utopus.bandcamp.com/music) | Drum & bass, dubstep, jungle & breaks | 3 / 3 | 0 |
| [Vaarcloc](https://vaarcloc.bandcamp.com/music) | Metal | 18 / 18 | 0 |
| [Valerinne](https://valerinne.bandcamp.com/music) | Metal | 14 / 14 | 0 |
| [VANDAAL](https://vandaalband.bandcamp.com/music) | Metal | 7 / 7 | 0 |
| [Văpaie](https://vapaie.bandcamp.com/music) | Metal | 1 / 1 | 0 |
| [vekt](https://vekt.bandcamp.com/music) | Techno | 5 / 5 | 0 |
| [Venter](https://venterofc.bandcamp.com/music) | Romanian minimal & house | 51 / 51 | 0 |
| [VOLK](https://volkmusic.bandcamp.com/music) | Techno | 13 / 13 | 0 |
| [Vosto](https://vosto.bandcamp.com/music) | Ambient & experimental | 10 / 10 | 0 |
| [vremir](https://vremir.bandcamp.com/music) | Free tekno, hardcore & sound systems | 48 / 48 | 0 |
| [W3 4R3 NUM83R5](https://wearenumbers.bandcamp.com/music) | Metal | 8 / 8 | 0 |
| [Wadafack](https://wadafack.bandcamp.com/music) | Romanian minimal & house | 64 / 64 | 0 |
| [Walk The Abyss](https://walktheabyss.bandcamp.com/music) | Metal | 2 / 2 | 0 |
| [Warrior Transmission](https://warriortransmission.bandcamp.com/music) | Dub & reggae | 16 / 16 | 0 |
| [xdosarpenalx](https://xdosarpenalx.bandcamp.com/music) | Punk & hardcore | 2 / 2 | 0 |
| [XOTIQ](https://xotiq.bandcamp.com/music) | Hip-hop | 8 / 8 | 0 |
| [Youthopian](https://youthopian.bandcamp.com/music) | Independent rock & pop | 5 / 5 | 0 |
| [Zaharenco](https://zaharenco.bandcamp.com/music) | Jazz & improvisation | 5 / 5 | 0 |
| [Zammorian](https://zammorian.bandcamp.com/music) | Independent rock & pop | 6 / 6 | 0 |
| [Zgaav](https://zgaav.bandcamp.com/music) | Romanian minimal & house | 5 / 5 | 0 |
| [Zgripsorum](https://zgripsorum.bandcamp.com/music) | Metal | 2 / 2 | 0 |
| [ZIMBRU](https://zimbru.bandcamp.com/music) | Independent rock & pop | 10 / 10 | 0 |
