import * as core from '@actions/core'

const start = Number(core.getState('start'))
const label = core.getState('label')

if (!start) {
  core.warning('No start time in state: did the main step run?')
} else {
  const seconds = ((Date.now() - start) / 1000).toFixed(1)
  core.info(`Timer "${label}": ${seconds} s`)
  await core.summary
    .addHeading('Job timer v1.1', 2)
    .addTable([
      [{ data: 'Label', header: true }, { data: 'Duration (s)', header: true }],
      [label, seconds]
    ])
    .write()
}
