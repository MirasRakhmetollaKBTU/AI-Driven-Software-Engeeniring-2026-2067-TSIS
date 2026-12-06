import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, input, output } from '@angular/core';

@Component({
    selector: 'prj-dial',
    template: `
        <span class="red dial-label">{{ label() }}</span>
        <div class="scale">
            <button type="button" class="knob" role="slider" [disabled]="locked()"
                [attr.aria-label]="label()" [attr.aria-valuemin]="0" [attr.aria-valuemax]="max()"
                [attr.aria-valuenow]="value()" [attr.aria-valuetext]="description()"
                [style.--angle]="(-136 + 272 * value() / max()) + 'deg'" [class.dragging]="pointer !== null"
                (pointerdown)="start($event)" (pointermove)="drag($event)"
                (pointerup)="end($event)" (pointercancel)="end($event)" (lostpointercapture)="end($event)"
                (keydown)="key($event)" (click)="activate($event)">
                <span class="cap"></span>
                @if (large()) { <canvas #model aria-hidden="true"></canvas> }
                <span class="pointer"></span>
            </button>
        </div>
        <div class="dial-value">
            <button [disabled]="locked()" (click)="step(-1)" [attr.aria-label]="label() + ' −'">−</button>
            <span class="red">{{ readout() }}</span>
            <button [disabled]="locked()" (click)="step(1)" [attr.aria-label]="label() + ' +'">+</button>
        </div>`,
})
export class DialComponent implements AfterViewInit, OnDestroy {
    readonly label = input.required<string>();
    readonly description = input.required<string>();
    readonly readout = input.required<string>();
    readonly value = input.required<number>();
    readonly max = input.required<number>();
    readonly locked = input(false);
    readonly large = input(false);
    readonly bounded = input(false);
    readonly changeValue = output<number>();
    @ViewChild('model') model?: ElementRef<HTMLCanvasElement>;
    pointer: number | null = null;
    private x = 0;
    private y = 0;
    private lastAngle: number | null = null;
    private remainder = 0;
    private dragValue = 0;
    private moved = false;
    private destroyed = false;
    private dispose?: () => void;

    async ngAfterViewInit() {
        const canvas = this.model?.nativeElement;
        if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches ||
            !window.WebGL2RenderingContext || navigator.hardwareConcurrency < 4) return;
        try {
            const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, failIfMajorPerformanceCaveat: true });
            if (!gl) return;
            const { renderDial } = await import('./metal');
            if (!this.destroyed) this.dispose = renderDial(canvas, gl);
        } catch { canvas.hidden = true; }
    }

    ngOnDestroy() { this.destroyed = true; this.dispose?.(); }

    step(delta: number) {
        const count = this.max() + 1;
        const next = this.value() + delta;
        this.changeValue.emit(this.bounded() ? Math.min(count - 1, Math.max(0, next)) : (next % count + count) % count);
    }

    start(e: PointerEvent) {
        if (e.button !== 0 || this.locked() || this.pointer !== null) return;
        const knob = e.currentTarget as HTMLElement;
        knob.setPointerCapture(e.pointerId);
        this.pointer = e.pointerId;
        const box = knob.getBoundingClientRect();
        this.x = box.left + box.width / 2;
        this.y = box.top + box.height / 2;
        this.lastAngle = this.angle(e);
        this.remainder = 0;
        this.dragValue = this.value();
        this.moved = false;
    }

    private angle(e: PointerEvent): number | null {
        const x = e.clientX - this.x;
        const y = e.clientY - this.y;
        return Math.hypot(x, y) < 6 ? null : Math.atan2(y, x) * 180 / Math.PI;
    }

    drag(e: PointerEvent) {
        if (this.pointer !== e.pointerId) return;
        const angle = this.angle(e);
        const previous = this.lastAngle;
        this.lastAngle = angle;
        if (angle === null || previous === null) return;

        this.remainder += ((angle - previous + 540) % 360) - 180;
        const degreesPerStep = Math.min(45, 272 / this.max());
        const steps = Math.trunc(this.remainder / degreesPerStep);
        if (!steps) return;
        this.remainder -= steps * degreesPerStep;
        this.moved = true;
        const count = this.max() + 1;
        const next = this.dragValue + steps;
        const selected = this.bounded() ? Math.min(count - 1, Math.max(0, next)) : (next % count + count) % count;
        if (selected === this.dragValue) return;
        this.dragValue = selected;
        this.changeValue.emit(selected);
    }

    end(e: PointerEvent) {
        if (this.pointer === e.pointerId) this.pointer = null;
    }

    activate(e: MouseEvent) {
        if (!this.moved || e.detail === 0) this.step(this.bounded() && this.value() === this.max() ? -1 : 1);
        this.moved = false;
    }

    key(e: KeyboardEvent) {
        switch (e.key) {
            case 'ArrowRight': case 'ArrowUp': this.step(1); break;
            case 'ArrowLeft': case 'ArrowDown': this.step(-1); break;
            case 'Home': this.changeValue.emit(0); break;
            case 'End': this.changeValue.emit(this.max()); break;
            default: return;
        }
        e.preventDefault();
    }
}
