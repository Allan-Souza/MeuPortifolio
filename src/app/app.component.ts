import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { PROFILE_DATA, ProfileData } from './data/profile.data';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroCardComponent } from './components/hero-card/hero-card.component';
import { AboutSectionComponent } from './components/about-section/about-section.component';
import { ProjectsSectionComponent } from './components/projects-section/projects-section.component';
import { TimelineSectionComponent } from './components/timeline-section/timeline-section.component';
import { StackSectionComponent } from './components/stack-section/stack-section.component';
import { ContactSectionComponent } from './components/contact-section/contact-section.component';
import { ToastService } from './services/toast.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroCardComponent,
    AboutSectionComponent,
    ProjectsSectionComponent,
    TimelineSectionComponent,
    StackSectionComponent,
    ContactSectionComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-dvh w-full bg-retro-grid">
      <!-- Navbar Sticky com Navegação + ThemeToggle + Botão Falar Comigo -->
      <app-navbar class="block" [profile]="profile()" />

      <!-- Container Responsivo (Mobile-First -> Desktop 1024px) -->
      <main class="mx-auto flex w-full max-w-5xl flex-col gap-14 px-4 py-8 sm:px-6 sm:py-12">
        <!-- 1. Apresentação / Hero (Imagem 1) -->
        <app-hero-card class="block" [profile]="profile()" />

        <!-- 2. // 01. SOBRE -->
        <app-about-section
          class="block"
          [codeComment]="profile().sections.about.codeComment"
          [content]="profile().sections.about.content"
        />

        <!-- 3. // 02. PROJETOS -->
        <app-projects-section
          class="block"
          [codeComment]="profile().sections.projects.codeComment"
          [projects]="profile().sections.projects.items"
        />

        <!-- 4. // 03. TRAJETÓRIA -->
        <app-timeline-section
          class="block"
          [codeComment]="profile().sections.timeline.codeComment"
          [items]="profile().sections.timeline.items"
        />

        <!-- 5. // 04. STACK / HABILIDADES -->
        <app-stack-section
          class="block"
          [codeComment]="profile().sections.stack.codeComment"
          [items]="profile().sections.stack.items"
        />

        <!-- 6. // 05. CONEXÃO (Imagem 2) -->
        <app-contact-section class="block" [profile]="profile()" />

        <!-- Rodapé discreto centralizado (IBM Plex Mono) -->
        <footer class="border-t border-zinc-200 pt-8 pb-4 text-center dark:border-[#2E2E2E]">
          <p class="font-mono text-xs sm:text-sm text-zinc-500 dark:text-[#A1A1AA]">
            // {{ profile().footer.text }}
          </p>
        </footer>
      </main>

      <!-- Toast de Feedback Visual (E-mail copiado / Contato baixado / Envio) -->
      @if (toastService.toast(); as activeToast) {
        <div
          role="status"
          aria-live="polite"
          class="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transform"
        >
          <div
            class="inline-flex items-center gap-2.5 rounded-full border border-[#F59E0B] bg-[#1E1E1E] px-5 py-2.5 font-mono text-sm font-medium text-[#EDEDED] shadow-xl"
          >
            <span class="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" aria-hidden="true"></span>
            <span>{{ activeToast.message }}</span>
          </div>
        </div>
      }
    </div>
  `
})
export class AppComponent {
  readonly profile = signal<ProfileData>(PROFILE_DATA);
  readonly toastService = inject(ToastService);
}
