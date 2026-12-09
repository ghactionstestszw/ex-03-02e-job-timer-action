import { c as getState, w as warning, i as info, d as summary } from './core-DiKhctDd.js';
import 'os';
import 'crypto';
import 'fs';
import 'path';
import 'http';
import 'https';
import 'net';
import 'tls';
import 'events';
import 'assert';
import 'util';
import 'node:assert';
import 'node:net';
import 'node:http';
import 'node:stream';
import 'node:buffer';
import 'node:util';
import 'node:querystring';
import 'node:events';
import 'node:diagnostics_channel';
import 'node:tls';
import 'node:zlib';
import 'node:perf_hooks';
import 'node:util/types';
import 'node:worker_threads';
import 'node:url';
import 'node:async_hooks';
import 'node:console';
import 'node:dns';
import 'string_decoder';
import 'child_process';
import 'timers';

const start = Number(getState('start'));
const label = getState('label');

if (!start) {
  warning('No start time in state: did the main step run?');
} else {
  const seconds = ((Date.now() - start) / 1000).toFixed(1);
  info(`Timer "${label}": ${seconds} s`);
  await summary
    .addHeading('Job timer v1.1', 2)
    .addTable([
      [{ data: 'Label', header: true }, { data: 'Duration (s)', header: true }],
      [label, seconds]
    ])
    .write();
}
