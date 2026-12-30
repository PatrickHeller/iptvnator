import { DOCUMENT, computed, inject, signal, type Signal } from '@angular/core';
import type { ResolvedPortalPlayback } from '@iptvnator/shared/interfaces';
import type {
    AndroidDecoderMode,
    AndroidPlaybackActions,
} from '../player-controls/android-playback-actions';
import type { AndroidTvPlayback } from './android-tv-playback';
import type { AndroidTvExternalPlayback } from './android-tv-external-playback';

/** One session-local menu shared by TV, touch and legacy web controls. */
export class AndroidPlayerMenuActions implements AndroidPlaybackActions {
    private readonly window = inject(DOCUMENT).defaultView as
        | (Window & {
              TvShell?: { postMessage(message: string): void };
              iptvnatorAndroidDecoderMode?: string;
          })
        | null;
    readonly decoderMode = signal<AndroidDecoderMode>(
        readDecoderMode(this.window?.iptvnatorAndroidDecoderMode)
    );
    readonly controlsVisible = signal(true);
    readonly menuOpen = signal(false);
    readonly engaged = signal(false);
    readonly visible = computed(
        () =>
            this.options.native.isShell &&
            !!this.options.playback().streamUrl.trim()
    );
    readonly pending = computed(() => this.options.native.pending());
    readonly builtInStatus = computed(() => {
        const { native, playback } = this.options;
        if (!native.canUse(playback())) return 'unsupported';
        return native.isEnabled() ? 'ready' : 'disabled';
    });
    readonly externalStatus = computed(() => {
        const external = this.options.external;
        if (!external.allowed()) return 'unsupported';
        if (external.checking()) return 'checking';
        return external.available() ? 'ready' : 'missing';
    });

    constructor(
        private readonly options: {
            native: AndroidTvPlayback;
            external: AndroidTvExternalPlayback;
            playback: Signal<ResolvedPortalPlayback>;
            live: Signal<boolean>;
            startTime: Signal<number>;
            captions: Signal<boolean>;
            surface: HTMLElement;
        }
    ) {}

    openBuiltIn(): void {
        const o = this.options;
        o.native.open(
            o.playback(),
            o.live(),
            o.startTime(),
            o.captions(),
            o.surface
        );
    }

    openSettings(): void {
        if (this.builtInStatus() !== 'disabled' || this.pending()) return;
        this.window?.TvShell?.postMessage(
            JSON.stringify(['openSettings', 'playback'])
        );
    }

    setDecoderMode(mode: AndroidDecoderMode): void {
        if (mode === this.decoderMode()) return;
        this.decoderMode.set(mode);
        this.window?.TvShell?.postMessage(
            JSON.stringify(['setNativeDecoderMode', mode])
        );
    }

    openExternal(): void {
        if (!this.pending()) this.options.external.choose();
    }
}

function readDecoderMode(value: string | undefined): AndroidDecoderMode {
    return value === 'hardware' || value === 'software' ? value : 'auto';
}
