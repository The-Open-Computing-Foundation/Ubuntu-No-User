import Clutter from 'gi://Clutter';
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import Pango from 'gi://Pango';
import Shell from 'gi://Shell';
import St from 'gi://St';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import {ACTIONS, GRAMMAR, HELP, explicitAction, parseAction, requestForModel} from './actions.js';

const RUNNER = '/opt/ubuntu-no-user/run-qwen';
const HEIGHT = 50;
const HISTORY_LIMIT = 12;
const MODEL_TIMEOUT_SECONDS = 120;

Gio._promisify(Gio.Subprocess.prototype, 'communicate_utf8_async', 'communicate_utf8_finish');

export default class NoUserPrompt extends Extension {
    enable() {
        this._history = [];
        this._request = null;
        this._dock = new St.BoxLayout({style_class: 'nouser-dock', reactive: true});
        this._entry = new St.Entry({
            style_class: 'nouser-entry', hint_text: 'Ask Qwen to open an app…',
            accessible_name: 'Ask Qwen', x_expand: true, can_focus: true,
            y_align: Clutter.ActorAlign.CENTER,
        });
        this._entry.clutter_text.set_max_length(384);
        this._entry.clutter_text.connect('activate', () => void this._submit());
        this._send = this._button('Send', () => void this._submit(), 'nouser-send');
        this._stop = this._button('Stop', () => this._stopRequest('Stopped'));
        this._setBusy(false);
        this._historyButton = this._button('History', () => this._toggleHistory());
        this._status = new St.Label({
            text: 'Ready', y_align: Clutter.ActorAlign.CENTER,
        });
        this._status.clutter_text.ellipsize = Pango.EllipsizeMode.END;
        this._status.set_width(176);

        for (const actor of [this._entry, this._send, this._stop, this._historyButton, this._status])
            this._dock.add_child(actor);

        Main.layoutManager.addChrome(this._dock, {affectsStruts: true, trackFullscreen: true});
        this._monitorSignal = Main.layoutManager.connect('monitors-changed', () => this._placeDock());
        this._placeDock();
    }

    disable() {
        Main.layoutManager.disconnect(this._monitorSignal);
        this._stopRequest('Stopped');
        this._closeHistory();
        this._dock.destroy();
        this._dock = null;
        this._history = null;
    }

    _button(name, handler, extraClass = '') {
        const button = new St.Button({
            label: name, style_class: 'nouser-button ' + extraClass, can_focus: true,
            y_align: Clutter.ActorAlign.CENTER,
        });
        button.connect('clicked', handler);
        return button;
    }

    _placeDock() {
        const monitor = Main.layoutManager.primaryMonitor;
        if (!monitor)
            return;
        this._dock.set_position(monitor.x, monitor.y + monitor.height - HEIGHT);
        this._dock.set_size(monitor.width, HEIGHT);
        this._closeHistory();
    }

    _record(status) {
        this._status.text = status;
        this._remember(status);
    }

    _remember(message) {
        this._history.unshift(message);
        this._history.length = Math.min(this._history.length, HISTORY_LIMIT);
        if (this._historyPanel)
            this._refreshHistory();
    }

    _toggleHistory() {
        if (this._historyPanel) {
            this._closeHistory();
            return;
        }
        const monitor = Main.layoutManager.primaryMonitor;
        if (!monitor)
            return;
        this._historyPanel = new St.BoxLayout({
            orientation: Clutter.Orientation.VERTICAL, style_class: 'nouser-history', reactive: true,
        });
        Main.layoutManager.addChrome(this._historyPanel, {trackFullscreen: true});
        this._refreshHistory();
    }

    _refreshHistory() {
        const monitor = Main.layoutManager.primaryMonitor;
        if (!monitor || !this._historyPanel)
            return;
        this._historyPanel.destroy_all_children();
        const lines = this._history.length ? this._history.slice(0, 8) : [HELP];
        const width = Math.min(560, monitor.width - 32);
        for (const line of lines) {
            const label = new St.Label({text: line});
            label.clutter_text.line_wrap = true;
            label.clutter_text.set_max_length(520);
            this._historyPanel.add_child(label);
        }
        const [, height] = this._historyPanel.get_preferred_height(width);
        this._historyPanel.set_width(width);
        this._historyPanel.set_position(monitor.x + 16, monitor.y + monitor.height - HEIGHT - height - 8);
    }

    _closeHistory() {
        this._historyPanel?.destroy();
        this._historyPanel = null;
    }

    _setBusy(busy) {
        this._send.set_reactive(!busy);
        this._stop.set_reactive(busy);
        this._send.set_can_focus(!busy);
        this._stop.set_can_focus(busy);
        const inactive = busy ? this._send : this._stop;
        const active = busy ? this._stop : this._send;
        inactive.add_style_pseudo_class('insensitive');
        active.remove_style_pseudo_class('insensitive');
    }

    _stopRequest(status) {
        const request = this._request;
        if (!request)
            return;
        this._request = null;
        if (request.timer)
            GLib.Source.remove(request.timer);
        request.cancellable.cancel();
        if (request.process && !request.finished)
            request.process.force_exit();
        if (request.pointer) {
            request.pointer.destroy();
            request.pointer = null;
        }
        this._setBusy(false);
        this._record(status);
    }

    async _submit() {
        const input = this._entry.get_text().trim();
        if (!input || this._request)
            return;
        this._entry.set_text('');
        this._closeHistory();
        const request = {cancellable: new Gio.Cancellable(), timer: 0};
        this._request = request;
        this._setBusy(true);
        this._remember('You: ' + input);
        this._record('Qwen is thinking');
        request.timer = GLib.timeout_add_seconds(GLib.PRIORITY_DEFAULT, MODEL_TIMEOUT_SECONDS, () => {
            request.timer = 0;
            this._stopRequest('Qwen timed out');
            return GLib.SOURCE_REMOVE;
        });
        try {
            request.process = Gio.Subprocess.new([RUNNER, GRAMMAR],
                Gio.SubprocessFlags.STDIN_PIPE | Gio.SubprocessFlags.STDOUT_PIPE |
                Gio.SubprocessFlags.STDERR_SILENCE);
            const [stdout] = await request.process.communicate_utf8_async(
                requestForModel(input), request.cancellable);
            request.finished = true;
            if (this._request !== request)
                return;
            if (!request.process.get_successful())
                throw new Error('Local inference failed');

            const action = explicitAction(input) ?? parseAction(stdout);
            if (!action || action === ACTIONS.SHOW_HELP) {
                this._record(action ? HELP : 'Unsupported request. ' + HELP);
                if (!this._historyPanel)
                    this._toggleHistory();
                return;
            }
            const apps = Shell.AppSystem.get_default();
            const app = action.ids.map(id => apps.lookup_app(id)).find(candidate => candidate !== null);
            if (!app) {
                this._record(action.label + ' is unavailable in this session');
                return;
            }
            this._record('Opening ' + action.label);
            await this._showPointer(request);
            if (this._request !== request)
                return;
            app.activate();
            this._record('Launch requested for ' + action.label);
        } catch (error) {
            if (this._request === request) {
                console.error('Ubuntu No User preview: ' + error.message);
                this._record('Qwen could not complete the request');
            }
        } finally {
            if (this._request === request) {
                if (request.timer)
                    GLib.Source.remove(request.timer);
                this._request = null;
                this._setBusy(false);
            }
        }
    }

    _showPointer(request) {
        const monitor = Main.layoutManager.primaryMonitor;
        if (!monitor)
            return Promise.resolve();
        const targetX = monitor.x + Math.round(monitor.width * 0.53);
        const targetY = monitor.y + Math.round(monitor.height * 0.40);
        return new Promise(resolve => {
            const pointer = new St.Icon({
                icon_name: 'input-mouse-symbolic', icon_size: 20,
                style_class: 'nouser-pointer', reactive: false,
            });
            request.pointer = pointer;
            pointer.set_position(monitor.x + Math.round(monitor.width / 2),
                monitor.y + monitor.height - HEIGHT - 32);
            pointer.connect('destroy', resolve);
            Main.layoutManager.addTopChrome(pointer, {trackFullscreen: true});
            pointer.ease({
                x: targetX, y: targetY, duration: 420, mode: Clutter.AnimationMode.EASE_OUT_CUBIC,
                onComplete: () => pointer.ease({
                    opacity: 0, duration: 240, mode: Clutter.AnimationMode.EASE_OUT_QUAD,
                    onComplete: () => {
                        request.pointer = null;
                        pointer.destroy();
                    },
                }),
            });
        });
    }
}
