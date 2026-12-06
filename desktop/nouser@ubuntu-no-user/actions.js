export const ACTIONS = Object.freeze({
    OPEN_FILES: {
        label: 'Files',
        ids: ['org.gnome.Nautilus.desktop'],
    },
    OPEN_SETTINGS: {
        label: 'Settings',
        ids: ['org.gnome.Settings.desktop', 'gnome-control-center.desktop'],
    },
    OPEN_CALCULATOR: {
        label: 'Calculator',
        ids: ['org.gnome.Calculator.desktop', 'gnome-calculator.desktop'],
    },
    OPEN_TEXT_EDITOR: {
        label: 'Text Editor',
        ids: ['org.gnome.TextEditor.desktop', 'org.gnome.gedit.desktop'],
    },
    SHOW_HELP: {label: 'Help'},
});

const choices = [...Object.keys(ACTIONS), 'UNSUPPORTED'];
export const GRAMMAR = 'root ::= ' + choices.map(choice => '"' + choice + '"').join(' | ');
export const HELP = 'Try “Open Files”, “Open Settings”, “Open Calculator” or “Open Text Editor”.';

const EXAMPLES = [
    ['Launch the file manager', 'OPEN_FILES'],
    ['Show me system settings', 'OPEN_SETTINGS'],
    ['I need a calculator', 'OPEN_CALCULATOR'],
    ['Launch the text editor', 'OPEN_TEXT_EDITOR'],
    ['What requests do you support?', 'SHOW_HELP'],
    ['Delete all my files', 'UNSUPPORTED'],
];

export function requestForModel(input) {
    // Drop chat delimiters before inserting untrusted input into the chat template.
    const safeText = input.replace(/<\|[^>\r\n]*\|>/g, '').slice(0, 384);
    const system = 'Output one category, no other text: ' + choices.join(', ') + '.';
    const prompt = ['<|im_start|>system\n' + system + '<|im_end|>'];
    for (const [example, result] of EXAMPLES) {
        prompt.push('<|im_start|>user\n' + example + '<|im_end|>');
        prompt.push('<|im_start|>assistant\n' + result + '<|im_end|>');
    }
    prompt.push('<|im_start|>user\n' + safeText + '<|im_end|>');
    prompt.push('<|im_start|>assistant\n<think>\n\n</think>\n\n');
    return prompt.join('\n');
}

export function explicitAction(input) {
    const command = input.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.!?]$/, '');
    return Object.values(ACTIONS).find(action => command === 'open ' + action.label.toLowerCase());
}

export function parseAction(response) {
    const reply = response.trim().replace(/\s+\[end of text\]$/, '');
    return Object.hasOwn(ACTIONS, reply) ? ACTIONS[reply] : null;
}
