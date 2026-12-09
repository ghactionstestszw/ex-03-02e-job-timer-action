import * as core from '@actions/core'

const label = core.getInput('label')
const startedAt = new Date()

// Each phase (main, post) is a separate process: pass data through state.
core.saveState('start', String(startedAt.getTime()))
core.saveState('label', label)
core.setOutput('started-at', startedAt.toISOString())
core.info(`Timer "${label}" started at ${startedAt.toISOString()}`)

if (core.getInput('fail') === 'true') {
  core.setFailed('Failing on purpose (input fail=true)')
}
