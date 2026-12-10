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
    <div class="min-h-dvh w-full overflow-x-hidden bg-retro-grid">
      <!-- Navbar Sticky com Navegação + ThemeToggle + Botão Falar Comigo -->
      <app-navbar class="block" [profile]="profile()" />

      <!-- Container Responsivo (Mobile-First -> Desktop 1024px) -->
      <main class="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-6 sm:gap-14 sm:px-6 sm:py-12">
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

        <!-- Rodapé (idêntico à referência) -->
        <footer
          class="flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-8 pb-4 text-center sm:flex-row sm:text-left dark:border-[#2E2E2E]"
        >
          <p class="text-sm text-zinc-500 dark:text-[#A1A1AA]">
            {{ profile().footer.text }}
          </p>

          <a
            href="#inicio"
            aria-label="Voltar ao topo da página"
            class="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-800 transition-colors duration-150 hover:text-[#D97706] dark:text-[#EDEDED] dark:hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded"
          >
            <span>Voltar ao topo</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="transition-transform duration-150 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              <path d="m18 15-6-6-6 6"></path>
            </svg>
          </a>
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
