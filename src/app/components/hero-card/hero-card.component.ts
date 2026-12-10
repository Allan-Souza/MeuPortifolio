import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { ProfileData } from '../../data/profile.data';
import { VcardService } from '../../services/vcard.service';

@Component({
  selector: 'app-hero-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="inicio" class="scroll-mt-24 pt-2 sm:pt-6">
      <!-- Badge de status -->
      <div
        class="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400"
        role="status"
      >
        <span class="relative flex h-2 w-2" aria-hidden="true">
          <span
            class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"
          ></span>
          <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
        </span>
        <span>{{ profile().statusBadge.text }}</span>
      </div>

      <!-- Nome principal -->
      <h1
        class="mt-6 font-display text-4xl sm:text-5xl md:text-[54px] font-bold leading-[1.08] tracking-tight text-zinc-900 dark:text-[#EDEDED]"
      >
        {{ profile().identity.name }}
      </h1>

      <!-- Subtítulo em destaque -->
      <p
        class="mt-4 max-w-3xl font-display text-xl sm:text-2xl font-semibold leading-snug text-[#D97706] dark:text-[#F59E0B]"
      >
        {{ profile().identity.headline }}
      </p>

      <!-- Resumo de apresentação -->
      <p
        class="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-[#A1A1AA]"
      >
        {{ profile().identity.summary }}
      </p>

      <!-- Linha de Ações (CTAs + Ícones Sociais) -->
      <div class="mt-7 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
        <!-- CTA Principal: Ver Projetos em Destaque -->
        <a
          href="#projetos"
          class="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3 font-display text-sm font-bold text-[#121212] shadow-sm transition-all duration-150 hover:bg-[#D97706] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#121212]"
        >
          <span>Ver Projetos em Destaque</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6"></path>
          </svg>
        </a>

        <!-- CTA Secundário: Entrar em Contato -->
        <a
          href="#contato"
          class="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 font-display text-sm font-semibold text-zinc-900 transition-all duration-150 hover:border-[#F59E0B] hover:text-[#D97706] active:scale-[0.98] dark:border-[#2E2E2E] dark:bg-[#1E1E1E] dark:text-[#EDEDED] dark:hover:border-[#F59E0B] dark:hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <span>Entrar em Contato</span>
        </a>

        <!-- Botão NFC: Salvar Contato (.vcf) -->
        <button
          type="button"
          (click)="onSaveContact()"
          aria-label="Salvar contato de Allan Victor na agenda (.vcf)"
          class="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-3 font-display text-sm font-semibold text-zinc-800 transition-all duration-150 hover:border-[#F59E0B] hover:text-[#D97706] active:scale-[0.98] dark:border-[#2E2E2E] dark:bg-[#1E1E1E] dark:text-[#EDEDED] dark:hover:border-[#F59E0B] dark:hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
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
            aria-hidden="true"
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <line x1="19" x2="19" y1="8" y2="14"></line>
            <line x1="22" x2="16" y1="11" y2="11"></line>
          </svg>
          <span>{{ profile().ctas.primaryLabel }}</span>
        </button>

        <!-- Botão Currículo PDF -->
        <a
          [href]="profile().identity.resumePdfUrl"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Abrir ou baixar Currículo em PDF"
          class="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-3 font-display text-sm font-semibold text-zinc-800 transition-all duration-150 hover:border-[#F59E0B] hover:text-[#D97706] active:scale-[0.98] dark:border-[#2E2E2E] dark:bg-[#1E1E1E] dark:text-[#EDEDED] dark:hover:border-[#F59E0B] dark:hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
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
            aria-hidden="true"
          >
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
            <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
            <path d="M10 9H8"></path>
            <path d="M16 13H8"></path>
            <path d="M16 17H8"></path>
          </svg>
          <span>{{ profile().ctas.secondaryLabel }}</span>
        </a>

        <!-- Ícones Sociais Rápidos (GitHub e LinkedIn) -->
        <div class="flex items-center gap-2">
          <a
            [href]="profile().identity.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir GitHub de Allan Victor"
            class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-300 bg-white text-zinc-700 transition-colors duration-150 hover:border-[#F59E0B] hover:text-[#D97706] active:scale-95 dark:border-[#2E2E2E] dark:bg-[#1E1E1E] dark:text-[#EDEDED] dark:hover:border-[#F59E0B] dark:hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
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
              <path
                d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
              ></path>
              <path d="M9 18c-4.51 2-5-2-7-2"></path>
            </svg>
          </a>

          <a
            [href]="profile().identity.linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir LinkedIn de Allan Victor"
            class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-300 bg-white text-zinc-700 transition-colors duration-150 hover:border-[#F59E0B] hover:text-[#D97706] active:scale-95 dark:border-[#2E2E2E] dark:bg-[#1E1E1E] dark:text-[#EDEDED] dark:hover:border-[#F59E0B] dark:hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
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
              <path
                d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
              ></path>
              <rect width="4" height="12" x="2" y="9"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
        </div>
      </div>

      <!-- 4 Cards de Destaque (2x2 no mobile, 4 colunas no desktop) -->
      <div class="mt-8 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        @for (card of profile().heroHighlights; track card.id) {
          <div
            class="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5 transition-colors duration-150 hover:border-[#F59E0B] dark:border-[#2E2E2E] dark:bg-[#1E1E1E] dark:hover:border-[#F59E0B]"
          >
            <span
              class="block font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider"
              [class]="
                card.accent === 'emerald'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : card.accent === 'amber'
                    ? 'text-[#D97706] dark:text-[#F59E0B]'
                    : 'text-zinc-500 dark:text-[#A1A1AA]'
              "
            >
              {{ card.category }}
            </span>

            <h2
              class="mt-1.5 sm:mt-2 font-display text-sm sm:text-base font-bold leading-snug text-zinc-900 dark:text-[#EDEDED]"
            >
              {{ card.title }}
            </h2>

            <p class="mt-1 text-xs font-medium text-zinc-500 dark:text-[#A1A1AA]">
              {{ card.subtitle }}
            </p>
          </div>
        }
      </div>
    </section>
  `
})
export class HeroCardComponent {
  readonly profile = input.required<ProfileData>();
  private readonly vcardService = inject(VcardService);

  onSaveContact(): void {
    this.vcardService.downloadVCard(this.profile());
  }
}
