import { Injectable, OnDestroy } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PanelAudio implements OnDestroy {
    private context?: AudioContext;
    muted = false;

    play(kind: 'switch' | 'step' | 'tune' = 'step'): void {
        if (this.muted || !window.AudioContext) return;
        try {
            const context = this.context ??= new AudioContext();
            if (context.state === 'suspended') void context.resume().catch(() => {});
            const duration = kind === 'tune' ? 0.105 : kind === 'switch' ? 0.048 : 0.023;
            const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < data.length; i++) {
                const t = i / context.sampleRate;
                const knock = kind === 'tune' ? 0 : Math.sin(t * (kind === 'switch' ? 1320 : 3600));
                data[i] = (knock + Math.random() - 0.5) * 0.075 * Math.exp(-6 * t / duration);
            }
            const source = context.createBufferSource();
            source.buffer = buffer;
            source.connect(context.destination);
            source.start();
        } catch {
            // Audio is optional on devices with restricted audio contexts.
            this.muted = true;
        }
    }

    ngOnDestroy(): void { void this.context?.close(); }
}
