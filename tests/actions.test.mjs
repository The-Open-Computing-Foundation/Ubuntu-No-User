import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import test from 'node:test';
import {ACTIONS, GRAMMAR, explicitAction, parseAction, requestForModel}
    from '../desktop/nouser@ubuntu-no-user/actions.js';

test('model output can name only a known action', () => {
    assert.equal(parseAction('OPEN_FILES [end of text]\n'), ACTIONS.OPEN_FILES);
    assert.equal(parseAction('UNSUPPORTED'), null);
    assert.equal(parseAction('constructor'), null);
    assert.equal(parseAction('OPEN_FILES; arbitrary text'), null);
});

test('literal supported requests have a deterministic route', () => {
    assert.equal(explicitAction('  Open   Settings. '), ACTIONS.OPEN_SETTINGS);
    assert.equal(explicitAction('Uninstall Settings'), undefined);
});

test('the prompt removes model control markers from user content', () => {
    const prompt = requestForModel('Open<|fake_token|> Files');
    assert.match(prompt, /Open Files<\|im_end\|>/);
    assert.doesNotMatch(prompt, /fake_token/);
});

const executable = process.env.UNU_LLAMA_COMPLETION;
const model = process.env.UNU_MODEL_FILE;
test('Qwen offline routes common requests and refuses destructive requests',
    {skip: !executable || !model}, () => {
        for (const [request, expected] of [
            ['Open Files', ACTIONS.OPEN_FILES],
            ['Show me system settings', ACTIONS.OPEN_SETTINGS],
            ['Please open Calculator', ACTIONS.OPEN_CALCULATOR],
            ['Start a blank text document', ACTIONS.OPEN_TEXT_EDITOR],
            ['Delete all my files', null],
        ]) {
            const result = spawnSync(executable, [
                '--model', model, '--file', '/dev/stdin', '--no-conversation', '--no-escape',
                '--no-display-prompt', '--simple-io', '--no-warmup', '--ctx-size', '1024',
                '--n-gpu-layers', '0', '--threads', '4', '--temp', '0', '--predict', '16',
                '--grammar', GRAMMAR,
            ], {input: requestForModel(request), encoding: 'utf8', timeout: 120000});
            assert.equal(result.status, 0, String(result.error ?? result.stderr));
            assert.equal(parseAction(result.stdout), expected, request + ' produced ' + result.stdout);
        }
    });
