import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { ProfileData } from '../../data/profile.data';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ThemeToggleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-[#FAFAFA]/90 backdrop-blur-md transition-colors duration-150 dark:border-[#2E2E2E]/80 dark:bg-[#121212]/90"
    >
      <div class="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 sm:gap-3 px-4 sm:px-6">
        <!-- Marca / Avatar + Nome -->
        <a
          href="#inicio"
          (click)="closeMenu()"
          class="group flex min-w-0 items-center gap-2.5 sm:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-xl"
        >
          <div
            class="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B] font-display text-sm font-bold tracking-tight text-[#121212] shadow-sm transition-transform duration-150 group-hover:scale-105"
            aria-hidden="true"
          >
            {{ profile().identity.initials }}
          </div>
          <div class="min-w-0 leading-tight">
            <span
              class="block truncate font-display text-sm sm:text-base font-bold tracking-tight text-zinc-900 dark:text-[#EDEDED]"
            >
              {{ profile().navbar.brandName }}
            </span>
            <span class="hidden sm:block truncate text-[11px] font-medium text-zinc-500 dark:text-[#A1A1AA]">
              {{ profile().navbar.brandSubtitle }}
            </span>
          </div>
        </a>

        <!-- Navegação Desktop -->
        <nav aria-label="Navegação principal" class="hidden lg:flex items-center gap-6">
          @for (link of profile().navbar.links; track link.href) {
            <a
              [href]="link.href"
              class="text-sm font-medium text-zinc-600 transition-colors duration-150 hover:text-[#D97706] dark:text-[#A1A1AA] dark:hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded"
            >
              {{ link.label }}
            </a>
          }
        </nav>

        <!-- Ações Direita: ThemeToggle + Botão Falar Comigo + Menu Mobile -->
        <div class="flex shrink-0 items-center gap-2 sm:gap-3">
          <app-theme-toggle />

          <a
            [href]="profile().navbar.ctaHref"
            (click)="closeMenu()"
            class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F59E0B] px-3 sm:px-5 py-2 sm:py-2.5 font-display text-xs sm:text-sm font-bold text-[#121212] shadow-sm transition-all duration-150 hover:bg-[#D97706] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#121212]"
          >
            <span>{{ profile().navbar.ctaLabel }}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.4"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </a>

          <!-- Botão Menu Mobile / Tablet -->
          <button
            type="button"
            (click)="toggleMenu()"
            [attr.aria-expanded]="mobileMenuOpen()"
            aria-label="Abrir menu de navegação"
            class="inline-flex lg:hidden h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors duration-150 hover:border-[#F59E0B] hover:text-[#F59E0B] dark:border-[#2E2E2E] dark:bg-[#1E1E1E] dark:text-[#EDEDED]"
          >
            @if (mobileMenuOpen()) {
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            } @else {
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <line x1="4" x2="20" y1="12" y2="12"></line>
                <line x1="4" x2="20" y1="6" y2="6"></line>
                <line x1="4" x2="20" y1="18" y2="18"></line>
              </svg>
            }
          </button>
        </div>
      </div>

      <!-- Dropdown Mobile / Tablet -->
      @if (mobileMenuOpen()) {
        <nav
          aria-label="Navegação mobile"
          class="lg:hidden border-t border-zinc-200 bg-white px-4 py-3 dark:border-[#2E2E2E] dark:bg-[#1E1E1E]"
        >
          <div class="flex flex-col gap-1">
            @for (link of profile().navbar.links; track link.href) {
              <a
                [href]="link.href"
                (click)="closeMenu()"
                class="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors duration-150 hover:bg-zinc-100 hover:text-[#D97706] dark:text-[#EDEDED] dark:hover:bg-[#121212] dark:hover:text-[#F59E0B]"
              >
                {{ link.label }}
              </a>
            }
          </div>
        </nav>
      }
    </header>
  `
})
export class NavbarComponent {
  readonly profile = input.required<ProfileData>();
  readonly mobileMenuOpen = signal(false);

  toggleMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
