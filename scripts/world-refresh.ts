// Called only by the optional Pages job after the Romanian Bandcamp queue.
// The same service is never queried concurrently by the two importers.
import {collect} from './world-collect.ts'
import {ingest} from './world-import.ts'
await collect(true)
if(!process.exitCode)ingest(true)
