import assert from "node:assert";
import { mock, test } from "node:test";
import { Output } from './output'

test(`lib/utility/output#Output`, t => {
  const m = {
    log: mock.fn(),
    error: mock.fn()
  }

  const exit = t.mock.method(process, "exit", (() => undefined) as any)

  const output = new Output(m, { verbose: false })
  output.ok('ref', 'value')
  output.info('ref', 'value')
  output.error('string message' as any)
  output.error({ message: 'error message', stack: 'error stack' } as any)

  assert.deepEqual(m.log.mock.calls.map(call => call.arguments), [
    [
      "%c ✓ %s: %c%s",
      "color:green",
      "ref",
      "color:grey",
      "value",
    ]
  ])
  assert.deepEqual(m.error.mock.calls.map(call => call.arguments), [
    [
      "%c ✗ %s",
      "color:red",
      "string message",
    ],
    [
      "",
    ],
    [
      "%c ✗ %s",
      "color:red",
      "error message",
    ],
    [
      "",
    ],
  ])
  assert.deepEqual(exit.mock.calls.map(call => call.arguments), [
    [1],
    [1],
  ])
})

test(`lib/utility/output#Output (verbose)`, t => {
  const m = {
    log: mock.fn(),
    error: mock.fn()
  }

  const exit = t.mock.method(process, "exit", (() => undefined) as any)

  const output = new Output(m, { verbose: true })
  output.ok('ref', 'value')
  output.info('ref', 'value')
  output.error('string message' as any)
  output.error({ message: 'error message', stack: 'error stack' } as any)

  assert.deepEqual(m.log.mock.calls.map(call => call.arguments), [
    [
      "%c ✓ %s: %c%s",
      "color:green",
      "ref",
      "color:grey",
      "value",
    ],
    [
      "%c ❭ %s: %c%s",
      "color:yellow",
      "ref",
      "color:grey",
      "value",
    ],
  ])
  assert.deepEqual(m.error.mock.calls.map(call => call.arguments), [
    [
      "%c ✗ %s",
      "color:red",
      "string message",
    ],
    [
      "%c%s",
      "color:grey",
      "    NO STACK",
    ],
    [
      "",
    ],
    [
      "%c ✗ %s",
      "color:red",
      "error message",
    ],
    [
      "%c%s",
      "color:grey",
      "error stack",
    ],
    [
      "",
    ],
  ])

  assert.deepEqual(exit.mock.calls.map(call => call.arguments), [
    [1],
    [1],
  ])
})
