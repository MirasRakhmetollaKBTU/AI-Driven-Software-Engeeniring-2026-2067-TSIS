import { Component, input } from '@angular/core';

@Component({
    selector: 'prj-portrait',
    template: `
        @if (src(); as approvedPortrait) {
            <img [src]="approvedPortrait" [alt]="alt()">
        } @else {
            <span class="reticle" role="img" [attr.aria-label]="pending()" [title]="pending()">MR</span>
        }
    `,
})
export class PortraitComponent {
    readonly src = input<string | null>(null);
    readonly alt = input('');
    readonly pending = input.required<string>();
}
