import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { ProfileData } from '../../data/profile.data';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contato" aria-labelledby="section-contact" class="scroll-mt-24">
      <!-- Cabeçalho da Seção -->
      <div class="max-w-2xl">
        <span
          class="font-mono text-sm font-medium tracking-wider text-[#D97706] dark:text-[#F59E0B]"
        >
          {{ profile().sections.contact.codeComment }}
        </span>
        <h2
          id="section-contact"
          class="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-[#EDEDED]"
        >
          {{ profile().sections.contact.title }}
        </h2>
        <p class="mt-3 text-base leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
          {{ profile().sections.contact.subtitle }}
        </p>
      </div>

      <!-- Grid 2 Colunas: Cards de Contato (esquerda) + Formulário (direita) -->
      <div class="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <!-- Coluna Esquerda: 5 Cards de Conexão -->
        <div class="flex h-full flex-col justify-between gap-3.5 lg:col-span-5">
          <!-- 1. E-mail com botão Copiar -->
          <div
            class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition-colors duration-150 hover:border-[#F59E0B] dark:border-[#2E2E2E] dark:bg-[#1E1E1E] dark:hover:border-[#F59E0B]"
          >
            <div class="flex min-w-0 flex-1 items-center gap-3.5">
              <div
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#D97706] dark:text-[#F59E0B]"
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
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
              </div>
              <div class="min-w-0">
                <span class="block text-xs font-medium text-zinc-500 dark:text-[#A1A1AA]">
                  E-mail
                </span>
                <span
                  class="block truncate font-display text-sm font-semibold text-zinc-900 dark:text-[#EDEDED]"
                >
                  {{ profile().identity.email }}
                </span>
              </div>
            </div>

            <button
              type="button"
              (click)="copyEmail()"
              aria-label="Copiar endereço de e-mail"
              class="shrink-0 rounded-full border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-3 py-1.5 font-mono text-xs font-semibold text-[#B45309] transition-colors duration-150 hover:bg-[#F59E0B] hover:text-[#121212] active:scale-95 dark:text-[#F59E0B] dark:hover:bg-[#F59E0B] dark:hover:text-[#121212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              Copiar E-mail
            </button>
          </div>

          <!-- 2. LinkedIn -->
          <a
            [href]="profile().identity.linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir perfil no LinkedIn"
            class="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition-colors duration-150 hover:border-[#F59E0B] dark:border-[#2E2E2E] dark:bg-[#1E1E1E] dark:hover:border-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            <div class="flex min-w-0 items-center gap-3.5">
              <div
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors duration-150 group-hover:border-[#F59E0B]/40 group-hover:text-[#D97706] dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#A1A1AA] dark:group-hover:text-[#F59E0B]"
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
              </div>
              <div class="min-w-0">
                <span class="block text-xs font-medium text-zinc-500 dark:text-[#A1A1AA]">
                  LinkedIn
                </span>
                <span
                  class="block truncate font-display text-sm font-semibold text-zinc-900 dark:text-[#EDEDED]"
                >
                  {{ profile().sections.contact.linkedinDisplay }}
                </span>
              </div>
            </div>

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
              class="shrink-0 text-zinc-400 transition-colors duration-150 group-hover:text-[#F59E0B] dark:text-zinc-500"
              aria-hidden="true"
            >
              <path d="M15 3h6v6"></path>
              <path d="M10 14 21 3"></path>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
          </a>

          <!-- 3. GitHub -->
          <a
            [href]="profile().identity.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir perfil no GitHub"
            class="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition-colors duration-150 hover:border-[#F59E0B] dark:border-[#2E2E2E] dark:bg-[#1E1E1E] dark:hover:border-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            <div class="flex min-w-0 items-center gap-3.5">
              <div
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors duration-150 group-hover:border-[#F59E0B]/40 group-hover:text-[#D97706] dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#A1A1AA] dark:group-hover:text-[#F59E0B]"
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
              </div>
              <div class="min-w-0">
                <span class="block text-xs font-medium text-zinc-500 dark:text-[#A1A1AA]">
                  GitHub
                </span>
                <span
                  class="block truncate font-display text-sm font-semibold text-zinc-900 dark:text-[#EDEDED]"
                >
                  {{ profile().sections.contact.githubDisplay }}
                </span>
              </div>
            </div>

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
              class="shrink-0 text-zinc-400 transition-colors duration-150 group-hover:text-[#F59E0B] dark:text-zinc-500"
              aria-hidden="true"
            >
              <path d="M15 3h6v6"></path>
              <path d="M10 14 21 3"></path>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
          </a>

          <!-- 4. Telefone / WhatsApp -->
          <a
            [href]="profile().sections.contact.whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir conversa no WhatsApp"
            class="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition-colors duration-150 hover:border-emerald-500 dark:border-[#2E2E2E] dark:bg-[#1E1E1E] dark:hover:border-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <div class="flex min-w-0 items-center gap-3.5">
              <div
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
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
                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                  ></path>
                </svg>
              </div>
              <div class="min-w-0">
                <span class="block text-xs font-medium text-zinc-500 dark:text-[#A1A1AA]">
                  Telefone / WhatsApp
                </span>
                <span
                  class="block truncate font-display text-sm font-semibold text-zinc-900 dark:text-[#EDEDED]"
                >
                  {{ profile().sections.contact.phoneDisplay }}
                </span>
              </div>
            </div>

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
              class="shrink-0 text-zinc-400 transition-colors duration-150 group-hover:text-emerald-500 dark:text-zinc-500"
              aria-hidden="true"
            >
              <path d="M15 3h6v6"></path>
              <path d="M10 14 21 3"></path>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
          </a>

          <!-- 5. Localização -->
          <div
            class="flex items-center gap-3.5 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-[#2E2E2E] dark:bg-[#1E1E1E]"
          >
            <div
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#A1A1AA]"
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
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <div class="min-w-0">
              <span class="block text-xs font-medium text-zinc-500 dark:text-[#A1A1AA]">
                Localização
              </span>
              <span
                class="block font-display text-sm font-semibold text-zinc-900 dark:text-[#EDEDED]"
              >
                {{ profile().sections.contact.locationDisplay }}
              </span>
            </div>
          </div>
        </div>

        <!-- Coluna Direita: Formulário de Mensagem -->
        <div
          class="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 dark:border-[#2E2E2E] dark:bg-[#1E1E1E] lg:col-span-7"
        >
          <form (submit)="onSubmit($event)" class="flex h-full flex-col gap-4" novalidate>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  for="contact-name"
                  class="block font-display text-sm font-semibold text-zinc-800 dark:text-[#EDEDED]"
                >
                  Nome
                </label>
                <input
                  id="contact-name"
                  type="text"
                  [value]="name()"
                  (input)="name.set($any($event.target).value)"
                  placeholder="Seu nome completo"
                  required
                  class="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors duration-150 focus:border-[#F59E0B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#EDEDED] dark:placeholder:text-zinc-500 dark:focus:border-[#F59E0B]"
                />
              </div>

              <div>
                <label
                  for="contact-email"
                  class="block font-display text-sm font-semibold text-zinc-800 dark:text-[#EDEDED]"
                >
                  E-mail
                </label>
                <input
                  id="contact-email"
                  type="email"
                  [value]="email()"
                  (input)="email.set($any($event.target).value)"
                  placeholder="voce@empresa.com"
                  required
                  class="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors duration-150 focus:border-[#F59E0B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#EDEDED] dark:placeholder:text-zinc-500 dark:focus:border-[#F59E0B]"
                />
              </div>
            </div>

            <div>
              <label
                for="contact-subject"
                class="block font-display text-sm font-semibold text-zinc-800 dark:text-[#EDEDED]"
              >
                Assunto
              </label>
              <input
                id="contact-subject"
                type="text"
                [value]="subject()"
                (input)="subject.set($any($event.target).value)"
                placeholder="Oportunidade, projeto ou parceria"
                class="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors duration-150 focus:border-[#F59E0B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#EDEDED] dark:placeholder:text-zinc-500 dark:focus:border-[#F59E0B]"
              />
            </div>

            <div class="flex flex-1 flex-col">
              <label
                for="contact-message"
                class="block font-display text-sm font-semibold text-zinc-800 dark:text-[#EDEDED]"
              >
                Mensagem
              </label>
              <textarea
                id="contact-message"
                rows="4"
                [value]="message()"
                (input)="message.set($any($event.target).value)"
                placeholder="Conte um pouco sobre o projeto ou como posso ajudar..."
                required
                class="mt-2 w-full flex-1 resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors duration-150 focus:border-[#F59E0B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20 dark:border-[#2E2E2E] dark:bg-[#121212] dark:text-[#EDEDED] dark:placeholder:text-zinc-500 dark:focus:border-[#F59E0B]"
              ></textarea>
            </div>

            <div class="flex flex-col items-stretch justify-between gap-3 pt-1 sm:flex-row sm:items-center sm:gap-4">
              <button
                type="submit"
                class="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3 font-display text-sm font-bold text-[#121212] shadow-sm transition-all duration-150 hover:bg-[#D97706] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1E1E1E]"
              >
                <span>Enviar Mensagem</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="m22 2-7 20-4-9-9-4Z"></path>
                  <path d="M22 2 11 13"></path>
                </svg>
              </button>

              <span class="text-center text-xs font-medium text-zinc-500 sm:text-right dark:text-[#A1A1AA]">
                {{ profile().sections.contact.responseNote }}
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  `
})
export class ContactSectionComponent {
  readonly profile = input.required<ProfileData>();
  private readonly toastService = inject(ToastService);

  readonly name = signal('');
  readonly email = signal('');
  readonly subject = signal('');
  readonly message = signal('');

  async copyEmail(): Promise<void> {
    const targetEmail = this.profile().identity.email;
    try {
      await navigator.clipboard.writeText(targetEmail);
      this.toastService.show('E-mail copiado!');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = targetEmail;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      this.toastService.show('E-mail copiado!');
    }
  }

  onSubmit(event: Event): void {
    event.preventDefault();

    const senderName = this.name().trim();
    const senderEmail = this.email().trim();
    const msgSubject = this.subject().trim() || 'Contato via Portfólio';
    const msgBody = this.message().trim();

    if (!senderName || !senderEmail || !msgBody) {
      this.toastService.show('Preencha nome, e-mail e mensagem.');
      return;
    }

    const fullBody = `Olá Allan,\n\n${msgBody}\n\n---\nEnviado por: ${senderName} (${senderEmail})`;
    const mailtoUrl = `mailto:${encodeURIComponent(this.profile().identity.email)}?subject=${encodeURIComponent(msgSubject)}&body=${encodeURIComponent(fullBody)}`;

    window.location.href = mailtoUrl;
    this.toastService.show('Abrindo seu app de e-mail...');

    this.name.set('');
    this.email.set('');
    this.subject.set('');
    this.message.set('');
  }
}
