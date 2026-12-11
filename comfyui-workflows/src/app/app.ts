import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly nav = [
    { label: 'Showcase', href: '#showcase' },
    { label: 'Steps', href: '#steps' },
    { label: 'Features', href: '#features' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'FAQ', href: '#faq' },
  ];

  readonly heroPoints = [
    'Placeholder benefit number one',
    'Placeholder benefit number two',
    'Placeholder benefit number three',
  ];

  readonly showcase = [1, 2, 3, 4, 5, 6];

  readonly stack = ['ComfyUI', 'Model A', 'Model B', 'LoRA', 'Upscaler', 'Cloud GPU'];

  readonly before = ['Pain point one', 'Pain point two', 'Pain point three'];
  readonly after = ['Solution one', 'Solution two', 'Solution three'];

  readonly steps = [
    { title: 'Buy', text: 'Short description of the first step.' },
    { title: 'Import', text: 'Short description of the second step.' },
    { title: 'Generate', text: 'Short description of the third step.' },
  ];

  readonly features = [1, 2, 3, 4, 5, 6];

  readonly reviews = [1, 2, 3];

  readonly faq = [
    { q: 'Placeholder question one?', a: 'Placeholder answer.' },
    { q: 'Placeholder question two?', a: 'Placeholder answer.' },
    { q: 'Placeholder question three?', a: 'Placeholder answer.' },
  ];

  readonly year = new Date().getFullYear();
}
