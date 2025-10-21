<template>
  <div>
    <main
      v-if="isAppShell"
      class="min-h-screen bg-[#f5f7fb] text-slate-700 flex"
    >
      <aside
        class="flex min-h-screen w-[240px] flex-shrink-0 flex-col justify-between bg-white px-8 py-10 shadow-[0_28px_80px_rgba(34,46,81,0.08)] relative"
      >
          <div class="space-y-10">
            <div class="flex items-center gap-3">
              <span
                class="flex h-14 w-14 items-center justify-center rounded-full bg-[#e0f5ff]"
              >
                <img :src="logo" alt="Water" class="h-10 w-10" />
              </span>
              <span class="text-xl font-semibold text-[#205a82]">Water</span>
            </div>

            <nav class="space-y-2 text-sm font-semibold">
              <button
                v-for="item in navItems"
                :key="item.label"
                type="button"
                @click="item.to ? navigate(item.to) : null"
                class="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition"
                :class="isNavActive(item) ? item.activeClass : 'text-slate-500 hover:bg-[#f2f6fb]'"
              >
                <span
                  class="flex h-10 w-10 items-center justify-center rounded-2xl transition"
                  :class="isNavActive(item) ? item.iconBgActive || item.iconBg : item.iconBg"
                >
                  <svg
                    v-if="item.type === 'dashboard'"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    :class="['h-5 w-5', isNavActive(item) ? item.iconColorActive || baseIconColor : baseIconColor]"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="6"
                      height="6"
                      rx="1.5"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                    <rect
                      x="11"
                      y="3"
                      width="6"
                      height="4"
                      rx="1.5"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                    <rect
                      x="3"
                      y="11"
                      width="6"
                      height="6"
                      rx="1.5"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                    <rect
                      x="11"
                      y="9"
                      width="6"
                      height="8"
                      rx="1.5"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                  </svg>
                  <svg
                    v-else-if="item.type === 'reservoir'"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    :class="['h-5 w-5', isNavActive(item) ? item.iconColorActive || baseIconColor : baseIconColor]"
                  >
                    <path
                      d="M10 2.5s-5 5-5 8.5a5 5 0 0 0 10 0c0-3.5-5-8.5-5-8.5Z"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M7.5 12a2.5 2.5 0 0 0 5 0"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                    />
                  </svg>
                  <svg
                    v-else-if="item.type === 'users'"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    :class="['h-5 w-5', isNavActive(item) ? item.iconColorActive || baseIconColor : baseIconColor]"
                  >
                    <circle
                      cx="12.5"
                      cy="6.5"
                      r="2.5"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                    <path
                      d="M4 15c0-2 1.5-3.5 3.5-3.5h4c2 0 3.5 1.5 3.5 3.5"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                    />
                    <circle
                      cx="5.5"
                      cy="7.5"
                      r="2"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                    <path
                      d="M3.5 12.5c-1.2.5-2 1.7-2 3"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                    />
                  </svg>
                  <svg
                    v-else-if="item.type === 'map'"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    :class="['h-5 w-5', isNavActive(item) ? item.iconColorActive || baseIconColor : baseIconColor]"
                  >
                    <path
                      d="M4.5 3.5 1.5 5v11l3-1.5 4 2 4-2 4 2 3-1.5V5l-3 1.5-4-2-4 2-4-2Z"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M7.5 6V16"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                    />
                    <path
                      d="M12.5 4v10"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                    />
                  </svg>
                  <svg
                    v-else-if="item.type === 'calendar'"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    :class="['h-5 w-5', isNavActive(item) ? item.iconColorActive || baseIconColor : baseIconColor]"
                  >
                    <rect
                      x="3"
                      y="4"
                      width="14"
                      height="12.5"
                      rx="2"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                    <path
                      d="M6.5 2.5v3"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                    />
                    <path
                      d="M13.5 2.5v3"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                    />
                    <path
                      d="M3 8h14"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                    />
                    <rect x="6" y="10.5" width="3" height="3" rx="1" fill="currentColor" />
                  </svg>
                  <svg
                    v-else-if="item.type === 'notification'"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    :class="['h-5 w-5', isNavActive(item) ? item.iconColorActive || baseIconColor : baseIconColor]"
                  >
                    <path
                      d="M15.5 13.5v-3a5.5 5.5 0 1 0-11 0v3l-1.5 1.5h14l-1.5-1.5Z"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M10 17.5a2 2 0 0 0 2-2H8a2 2 0 0 0 2 2Z"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                    />
                  </svg>
                  <svg
                    v-else
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    :class="['h-5 w-5', isNavActive(item) ? item.iconColorActive || baseIconColor : baseIconColor]"
                  >
                    <path
                      d="m12.3 2.5-.6 1.8h-3.4L7.7 2.5 5.5 3.3l.9 1.9A6.5 6.5 0 0 0 5 8a6.5 6.5 0 0 0 1.4 2.8l-.9 1.9 2.2.8.6-1.8h3.4l.6 1.8 2.2-.8-.9-1.9A6.5 6.5 0 0 0 15 8a6.5 6.5 0 0 0-1.4-2.8l.9-1.9-2.2-.8Z"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle
                      cx="10"
                      cy="8.5"
                      r="2"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                  </svg>
                </span>
                <span>{{ item.label }}</span>
              </button>
            </nav>
          </div>

          <div
            class="flex items-center gap-4 rounded-3xl bg-[#f5f8fd] px-4 py-4 text-sm font-medium text-slate-600"
          >
            <span
              class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#59c4e6] via-[#6184ff] to-[#8b73ff] text-sm font-semibold text-white"
            >
              AD
            </span>
            <div class="space-y-0.5">
              <p class="font-semibold text-slate-700">Adama Dabo</p>
              <p class="text-xs text-slate-400">G.R</p>
            </div>
            <span class="ml-auto text-[#7ca4c0]">
              <svg
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
              >
                <path
                  d="M10 11.75a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Zm5 0a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Zm-10 0a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </div>
        </aside>

        <div class="flex-1 overflow-x-hidden">
          <div class="mx-auto flex min-h-screen max-w-[1240px] gap-8 px-10 py-12">
            <section class="flex flex-1 gap-8">
              <template v-if="isNotification">
                <div
                  class="w-[290px] flex-shrink-0 rounded-[32px] bg-white px-6 py-6 shadow-[0_24px_70px_rgba(34,46,81,0.07)]"
                >
              <div class="relative mb-5">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300"
                >
                  <path
                    d="M14.25 14.25 17 17"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M15.5 9.25a6.25 6.25 0 1 1-12.5 0 6.25 6.25 0 0 1 12.5 0Z"
                    stroke="currentColor"
                    stroke-width="1.5"
                  />
                </svg>
                <input
                  type="search"
                  placeholder="Rechercher une personne"
                  class="h-12 w-full rounded-2xl border border-transparent bg-[#f5f7fb] pl-11 pr-4 text-sm font-medium text-slate-500 outline-none transition focus:border-[#9ed0f4] focus:bg-white focus:ring-2 focus:ring-[#d1ecff]"
                />
              </div>
              <ul class="space-y-3">
                <li v-for="person in people" :key="person.email">
                  <button
                    type="button"
                    class="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition"
                    :class="[
                      person.active
                        ? 'bg-[#eef7ff] text-[#134d74]'
                        : 'text-slate-500 hover:bg-[#f3f7fc]',
                    ]"
                  >
                    <span
                      class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl text-sm font-semibold text-white"
                      :style="{ background: person.gradient }"
                    >
                      {{ person.initials }}
                    </span>
                    <div class="flex-1">
                      <p class="text-sm font-semibold">{{ person.name }}</p>
                      <p class="text-xs font-medium text-slate-400">
                        {{ person.email }}
                      </p>
                    </div>
                  </button>
                </li>
              </ul>
                </div>

                <div class="flex flex-1 flex-col gap-6">
                  <header class="flex flex-col gap-5">
                    <div class="flex items-center justify-between">
                  <h1 class="text-3xl font-semibold text-[#1e3f5e]">
                    Notifications
                  </h1>
                  <div class="flex items-center gap-3">
                    <button
                      v-for="filter in timeFilters"
                      :key="filter"
                      type="button"
                      class="rounded-2xl px-4 py-2 text-sm font-semibold transition"
                      :class="[
                        filter === activeFilter
                          ? 'bg-[#0f7c90] text-white shadow-[0_12px_28px_rgba(15,124,144,0.35)]'
                          : 'bg-white text-slate-400 shadow-[0_12px_28px_rgba(34,46,81,0.06)] hover:text-[#0f7c90]',
                      ]"
                    >
                      {{ filter }}
                    </button>
                  </div>
                </div>
              </header>

              <div class="space-y-4">
                <article
                  v-for="notification in notifications"
                  :key="notification.name + notification.time"
                  class="flex items-center justify-between rounded-[28px] bg-white px-6 py-5 shadow-[0_22px_64px_rgba(34,46,81,0.08)]"
                >
                  <div class="flex items-center gap-4">
                    <span
                      class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-3xl text-sm font-semibold text-white"
                      :style="{ background: notification.gradient }"
                    >
                      {{ notification.initials }}
                    </span>
                    <div>
                      <p class="text-base font-semibold text-[#1e3f5e]">
                        {{ notification.name }}
                      </p>
                      <p class="text-sm font-medium text-slate-400">
                        {{ notification.message }}
                      </p>
                    </div>
                  </div>

                  <div class="flex items-center gap-6">
                    <div class="flex items-center gap-2">
                      <button
                        type="button"
                        class="rounded-xl border border-transparent bg-[#0f7c90] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0c6b7b]"
                      >
                        Approuver
                      </button>
                      <button
                        type="button"
                        class="rounded-xl border border-[#e5eff7] bg-white px-5 py-2 text-sm font-semibold text-[#f36464] transition hover:border-[#f36464]"
                      >
                        Décliner
                      </button>
                    </div>
                    <p class="text-xs font-semibold text-slate-400">
                      {{ notification.time }}
                    </p>
                  </div>
                </article>
              </div>
                </div>
              </template>

              <template v-else-if="isCalendar">
                <div class="grid w-full grid-cols-[320px_minmax(0,1fr)] gap-8 relative">
                  <transition name="fade">
                    <div
                      v-if="showAssignmentModal"
                      class="absolute inset-0 z-20 flex items-center justify-center bg-[#11213f]/45 backdrop-blur-sm"
                    >
                      <div class="relative w-[480px] rounded-[36px] border-4 border-[#0f7c90] bg-white px-10 py-10 shadow-[0_40px_90px_rgba(24,45,80,0.25)]">
                        <button
                          type="button"
                          class="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#ffe5e5] text-[#ff7b8a] transition hover:bg-[#ffd6d6]"
                          @click="closeAssignment"
                        >
                          <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5">
                            <path d="m6 6 8 8M14 6 6 14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                          </svg>
                        </button>

                        <div class="space-y-6">
                          <header class="space-y-4 text-center">
                            <h2 class="text-xl font-semibold text-[#1f3a58]">Assignation de tache</h2>
                            <div class="inline-flex rounded-full bg-[#f7fbff] p-1">
                              <button
                                v-for="tab in assignmentTabs"
                                :key="tab"
                                type="button"
                                class="rounded-full px-4 py-1.5 text-xs font-semibold transition"
                                :class="tab === activeAssignmentTab ? 'bg-[#ffb290] text-white shadow-[0_10px_22px_rgba(255,178,144,0.35)]' : 'text-[#9aa8be]'"
                                @click="activeAssignmentTab = tab"
                              >
                                {{ tab }}
                              </button>
                            </div>
                          </header>

                          <div class="space-y-5 text-left">
                            <textarea
                              rows="2"
                              placeholder="Description"
                              class="w-full resize-none rounded-2xl border border-[#edf1f7] bg-[#f7f9fc] px-4 py-3 text-sm font-medium text-[#6c7b95] outline-none transition focus:border-[#0f7c90] focus:bg-white focus:ring-4 focus:ring-[#d8eef4]"
                            ></textarea>

                            <div class="flex items-start gap-4">
                              <span class="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-[#ffe7d7] text-[#ff8b5b]">
                                <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5">
                                  <path
                                    d="M5 9.167h10M7.5 12.5h5"
                                    stroke="currentColor"
                                    stroke-width="1.3"
                                    stroke-linecap="round"
                                  />
                                  <rect
                                    x="3.333"
                                    y="5.833"
                                    width="13.334"
                                    height="11.667"
                                    rx="2"
                                    stroke="currentColor"
                                    stroke-width="1.3"
                                  />
                                  <path
                                    d="M6.667 3.333v2.5M13.333 3.333v2.5"
                                    stroke="currentColor"
                                    stroke-width="1.3"
                                    stroke-linecap="round"
                                  />
                                </svg>
                              </span>
                              <div class="flex-1 space-y-1 text-sm font-semibold text-[#4f5e75]">
                                <div class="flex items-center gap-3">
                                  <span>Mardi, December 5</span>
                                  <span class="text-[#9aa8be]">12:00 - 1:00</span>
                                </div>
                                <p class="text-xs font-medium text-[#a6b3c5]">Fuseau horaire - Ne se répète pas</p>
                                <button type="button" class="text-xs font-semibold text-[#0f7c90] hover:text-[#0c6b7b]">
                                  Trouver une Heure
                                </button>
                              </div>
                            </div>

                            <div class="flex items-center gap-3">
                              <button
                                type="button"
                                class="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0f7c90] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_26px_rgba(15,124,144,0.35)] transition hover:bg-[#0c6b7b]"
                              >
                                <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5">
                                  <path
                                    d="M10 12.5a1.667 1.667 0 1 0 0-3.333 1.667 1.667 0 0 0 0 3.334Z"
                                    stroke="currentColor"
                                    stroke-width="1.3"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                  <path
                                    d="M3.333 9.167c0 4.166 4.167 6.666 6.667 6.666s6.667-2.5 6.667-6.666S12.5 2.5 10 2.5s-6.667 2.5-6.667 6.667Z"
                                    stroke="currentColor"
                                    stroke-width="1.3"
                                  />
                                </svg>
                                Equipes
                              </button>
                              <button
                                type="button"
                                class="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#d8e7f4] px-5 py-2.5 text-sm font-semibold text-[#0f7c90] transition hover:border-[#0f7c90]"
                              >
                                <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5">
                                  <path
                                    d="M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
                                    stroke="currentColor"
                                    stroke-width="1.3"
                                  />
                                  <path
                                    d="m13.75 4.167 1.667-1.667M4.583 13.333l-2.083 2.084"
                                    stroke="currentColor"
                                    stroke-width="1.3"
                                    stroke-linecap="round"
                                  />
                                  <path
                                    d="M16.667 9.167c0 5-4.167 8.333-6.667 8.333S3.333 14.167 3.333 9.167 7.5.833 10 .833s6.667 3.333 6.667 8.334Z"
                                    stroke="currentColor"
                                    stroke-width="1.3"
                                  />
                                </svg>
                                Ajout localisation
                              </button>
                            </div>

                            <div class="flex items-center gap-3 rounded-2xl border border-[#f1d9d6] bg-[#fff7f6] px-4 py-3">
                              <span class="flex h-10 w-10 items-center justify-center rounded-full bg-[#ffd1c1] text-[#ff7b8a]">
                                <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5">
                                  <path
                                    d="M10 10.833A2.916 2.916 0 1 0 10 5a2.916 2.916 0 0 0 0 5.833Z"
                                    stroke="currentColor"
                                    stroke-width="1.2"
                                  />
                                  <path
                                    d="M4.583 15.417c0-2.292 1.875-4.167 4.167-4.167h2.5c2.292 0 4.167 1.875 4.167 4.167"
                                    stroke="currentColor"
                                    stroke-width="1.2"
                                    stroke-linecap="round"
                                  />
                                </svg>
                              </span>
                              <div>
                                <p class="text-sm font-semibold text-[#4f5e75]">John Deo</p>
                                <p class="text-xs font-medium text-[#a6b3c5]">Propriétaire</p>
                              </div>
                            </div>

                            <div class="flex items-center justify-end gap-4">
                              <button
                                type="button"
                                class="rounded-full border border-[#d8e7f4] px-6 py-2 text-sm font-semibold text-[#5b6a82] transition hover:border-[#0f7c90] hover:text-[#0f7c90]"
                                @click="closeAssignment"
                              >
                                Fermer
                              </button>
                              <button
                                type="button"
                                class="rounded-full bg-[#0f7c90] px-6 py-2 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(15,124,144,0.28)] transition hover:bg-[#0c6b7b]"
                              >
                                Enregistrer
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </transition>
                  <div class="space-y-6">
                    <div class="rounded-[32px] bg-white px-7 py-7 shadow-[0_26px_66px_rgba(28,47,81,0.08)]">
                      <button
                        type="button"
                        class="mb-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0f7c90] px-5 py-3 text-sm font-semibold text-white shadow-[0_20px_44px_rgba(15,124,144,0.32)] transition hover:bg-[#0c6b7b]"
                        @click="openAssignment"
                      >
                        <span class="text-lg leading-none">+</span>
                        Créer un calendrier
                      </button>

                      <div class="rounded-[28px] border border-[#ecf1f8] bg-white p-5 text-center shadow-[0_18px_40px_rgba(28,47,81,0.06)]">
                        <p class="text-sm font-semibold text-[#63748b]">December 2, 2021</p>
                        <div class="mt-4 space-y-3">
                          <div class="flex items-center justify-between text-xs text-[#9aa8be]">
                            <span class="text-[10px] font-semibold uppercase tracking-wide">S</span>
                            <span class="text-[10px] font-semibold uppercase tracking-wide">M</span>
                            <span class="text-[10px] font-semibold uppercase tracking-wide">T</span>
                            <span class="text-[10px] font-semibold uppercase tracking-wide">W</span>
                            <span class="text-[10px] font-semibold uppercase tracking-wide">T</span>
                            <span class="text-[10px] font-semibold uppercase tracking-wide">F</span>
                            <span class="text-[10px] font-semibold uppercase tracking-wide">S</span>
                          </div>
                          <div class="grid grid-cols-7 gap-2 text-sm font-semibold text-[#7d8ba5]">
                            <template v-for="(week, wIndex) in miniCalendarWeeks" :key="`mini-${wIndex}`">
                              <span
                                v-for="day in week"
                                :key="`mini-day-${wIndex}-${day.label}`"
                                class="flex h-7 w-7 items-center justify-center rounded-full"
                                :class="[
                                  day.isSelected
                                    ? 'bg-[#0f7c90] text-white shadow-[0_8px_16px_rgba(15,124,144,0.28)]'
                                    : day.isMuted
                                      ? 'text-[#ccd4e2]'
                                      : 'hover:bg-[#eff5fb]',
                                ]"
                              >
                                {{ day.label }}
                              </span>
                            </template>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="rounded-[32px] bg-white px-7 py-7 shadow-[0_26px_66px_rgba(28,47,81,0.08)] relative">
                      <header class="mb-5 space-y-2">
                        <h2 class="text-lg font-semibold text-[#1e3f5e]">Equipes Maintenance</h2>
                        <div class="relative">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            class="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b9c5d7]"
                          >
                            <path
                              d="M14.25 14.25 17 17"
                              stroke="currentColor"
                              stroke-width="1.5"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M15.5 9.25a6.25 6.25 0 1 1-12.5 0 6.25 6.25 0 0 1 12.5 0Z"
                              stroke="currentColor"
                              stroke-width="1.5"
                            />
                          </svg>
                          <input
                            type="search"
                            placeholder="Rechercher une personne"
                            class="h-11 w-full rounded-2xl border border-transparent bg-[#f5f7fb] pl-11 pr-4 text-sm font-medium text-slate-500 outline-none transition focus:border-[#9ed0f4] focus:bg-white focus:ring-2 focus:ring-[#d1ecff]"
                          />
                        </div>
                      </header>

                      <ul class="space-y-3">
                        <li
                          v-for="member in calendarTeams"
                          :key="member.email"
                          class="flex items-center gap-3 rounded-2xl border border-transparent px-3 py-3 transition hover:border-[#d9e7f3]"
                        >
                          <span
                            class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 border-white shadow-[0_10px_20px_rgba(28,47,81,0.12)] text-sm font-semibold text-white"
                            :style="{ background: member.gradient }"
                          >
                            {{ member.initials }}
                          </span>
                          <div class="flex-1">
                            <p class="text-sm font-semibold text-[#1f3a58]">{{ member.name }}</p>
                            <p class="text-xs font-medium text-[#a1afc2]">{{ member.email }}</p>
                          </div>
                        </li>
                      </ul>

                      <button
                        type="button"
                        class="mt-6 inline-flex w-full items-center justify-center rounded-2xl border border-[#d7e4f2] px-4 py-3 text-sm font-semibold text-[#0f7c90] transition hover:border-[#0f7c90]"
                      >
                        Mon Emploi du Temps
                     </button>
                   </div>
                 </div>

                  <div class="flex flex-col gap-6">
                    <header class="flex items-start justify-between">
                      <div class="space-y-2">
                        <h1 class="text-3xl font-semibold text-[#1e3f5e]">Calendrier</h1>
                        <p class="text-sm font-medium text-[#7d8ba5]">December 2, 2021</p>
                      </div>
                      <div class="flex items-center gap-3">
                        <button
                          v-for="tab in calendarTabs"
                          :key="tab"
                          @click="setCalendarView(tab)"
                          type="button"
                          class="rounded-2xl px-5 py-2 text-sm font-semibold transition"
                          :class="tab === activeCalendarTab ? 'bg-[#0f7c90] text-white shadow-[0_12px_28px_rgba(15,124,144,0.35)]' : 'bg-white text-slate-400 shadow-[0_12px_28px_rgba(34,46,81,0.06)] hover:text-[#0f7c90]'"
                        >
                          {{ tab }}
                        </button>
                      </div>
                    </header>

                    <div class="rounded-[32px] bg-white px-8 py-7 shadow-[0_26px_60px_rgba(28,47,81,0.07)] relative">
                      <div class="mb-12 flex items-center justify-between">
                        <p class="text-sm font-semibold text-[#7d8ba5]">December 2, 2021</p>
                        <div class="flex items-center gap-3">
                          <button
                            type="button"
                            class="flex h-9 w-9 items-center justify-center rounded-full border border-[#d7e4f2] text-[#7d8ba5] hover:text-[#0f7c90]"
                          >
                            <svg
                              viewBox="0 0 20 20"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              class="h-4 w-4"
                            >
                              <path
                                d="M12.5 5 7.5 10l5 5"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </button>
                          <button
                            type="button"
                            class="flex h-9 w-9 items-center justify-center rounded-full border border-[#d7e4f2] text-[#7d8ba5] hover:text-[#0f7c90]"
                          >
                            <svg
                              viewBox="0 0 20 20"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              class="h-4 w-4"
                            >
                              <path
                                d="m7.5 5 5 5-5 5"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>

                      <div
                        v-if="activeCalendarTab === 'Jour'"
                        class="grid grid-cols-[120px_minmax(0,1fr)] gap-6 text-sm font-semibold text-[#7d8ba5]"
                      >
                        <div class="space-y-8">
                            <span v-for="slot in dayTimeSlots" :key="slot" class="block text-right leading-none">
                              {{ slot }}
                            </span>
                          </div>
                          <div class="relative">
                            <div class="space-y-8 border-l border-[#edf1f8] pl-8">
                              <span v-for="slot in dayTimeSlots" :key="`divider-${slot}`" class="block h-px w-full bg-[#edf1f8]" />
                            </div>
                            <div class="absolute inset-y-0 left-8 right-0">
                              <template v-for="event in dayEvents" :key="event.label">
                                <div
                                  class="absolute flex w-[220px] items-center justify-center rounded-full px-4 py-2 text-xs font-semibold text-white shadow-[0_16px_32px_rgba(28,47,81,0.12)]"
                                  :class="calendarEventStyles[event.type]"
                                  :style="{
                                    top: `calc(${event.startIndex * 60}px + ${event.offset || 0}px)`,
                                    left: event.align === 'right' ? 'calc(50% + 130px)' : event.align === 'center' ? 'calc(50% - 110px)' : '0',
                                  }"
                                >
                                  {{ event.label }}
                                </div>
                              </template>
                          </div>
                        </div>
                      </div>

                      <template v-else>
                        <div class="mt-4">
                          <div class="grid grid-cols-7 text-center text-sm font-semibold text-[#7d8ba5]">
                            <span v-for="day in calendarWeekdays" :key="`weekday-${day}`" class="py-2">
                              {{ day }}
                            </span>
                          </div>

                          <div class="mt-2 grid grid-cols-7 border border-[#e7ecf5] text-left text-sm font-semibold text-[#7d8ba5]">
                            <template v-for="(week, wIndex) in monthCalendarWeeks" :key="`week-${wIndex}`">
                              <div
                                v-for="day in week"
                                :key="`day-${wIndex}-${day.label}`"
                                class="relative flex min-h-[116px] flex-col gap-2 border-r border-b border-[#e7ecf5] px-4 py-4 last:border-r-0"
                                :class="day.isMuted ? 'bg-[#f9fbff]' : 'bg-white'"
                              >
                                <div
                                  class="text-base font-semibold"
                                  :class="day.isToday ? 'text-[#ff7049]' : day.isMuted ? 'text-[#d1d8e6]' : 'text-[#6e7d97]'"
                                >
                                  {{ day.label }}
                                </div>
                                <span
                                  v-if="day.hasAccent"
                                  class="absolute inset-x-4 top-0 h-[3px] rounded-full bg-[#ffb59c]"
                                />
                                <div class="flex flex-col gap-1">
                                  <template v-for="(event, eIndex) in day.events" :key="`event-${eIndex}`">
                                    <span
                                      v-if="event.type !== 'more'"
                                      class="inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-semibold"
                                      :class="calendarEventStyles[event.type]"
                                    >
                                      {{ event.label }}
                                    </span>
                                    <button
                                      v-else
                                      type="button"
                                      class="inline-flex items-center justify-center rounded-full border border-[#dbe4f2] px-3 py-1 text-xs font-semibold text-[#8fa0b8] transition hover:border-[#0f7c90] hover:text-[#0f7c90]"
                                    >
                                      {{ event.label }}
                                    </button>
                                  </template>
                                </div>
                              </div>
                            </template>
                          </div>
                        </div>
                      </template>
                    </div>
                  </div>
                </div>
              </template>

              <div
                v-else-if="isTasks"
                class="flex flex-1 flex-col gap-8"
              >
            <header class="flex items-start justify-between">
              <div class="space-y-6">
                <div>
                  <h1 class="text-3xl font-semibold text-[#1e3f5e]">
                    Aperçu des tâches
                  </h1>
                </div>
                <div class="inline-flex rounded-full bg-white p-2 shadow-[0_16px_38px_rgba(28,47,81,0.08)]">
                  <button
                    v-for="tab in taskTabs"
                    :key="tab"
                    type="button"
                    class="rounded-full px-5 py-2 text-sm font-semibold transition"
                    :class="tab === activeTaskTab ? 'bg-[#0f7c90] text-white shadow-[0_10px_24px_rgba(15,124,144,0.35)]' : 'text-slate-400 hover:text-[#0f7c90]'"
                  >
                    {{ tab }}
                  </button>
                </div>
              </div>

              <div class="flex flex-col items-end gap-4">
                <button
                  type="button"
                  class="inline-flex items-center gap-2 rounded-2xl bg-[#0f7c90] px-5 py-3 text-sm font-semibold text-white shadow-[0_20px_44px_rgba(15,124,144,0.32)] transition hover:bg-[#0c6b7b]"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4"
                  >
                    <path
                      d="M10 4.167v11.666"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                    />
                    <path
                      d="M4.167 10H15.833"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                    />
                  </svg>
                  Planifier Maintenance
                </button>

                <div class="relative">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b9c5d7]"
                  >
                    <path
                      d="M14.25 14.25 17 17"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M15.5 9.25a6.25 6.25 0 1 1-12.5 0 6.25 6.25 0 0 1 12.5 0Z"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                  </svg>
                  <input
                    type="search"
                    placeholder="Recherche..."
                    class="h-12 w-[240px] rounded-full border border-transparent bg-white px-5 pr-11 text-sm font-medium text-slate-500 shadow-[0_16px_32px_rgba(28,47,81,0.06)] outline-none transition focus:border-[#a8cee5] focus:ring-2 focus:ring-[#d1ecff]"
                  />
                </div>
              </div>
            </header>

            <div class="flex flex-col gap-10">
              <section
                v-for="section in taskSections"
                :key="section.title"
                class="rounded-[32px] bg-white px-8 py-7 shadow-[0_26px_60px_rgba(28,47,81,0.07)]"
              >
                <header class="mb-5 flex items-center justify-between">
                  <h2 class="text-lg font-semibold text-[#1e3f5e]">
                    {{ section.title }}
                  </h2>
                  <button
                    type="button"
                    class="text-sm font-semibold text-[#7067ff] transition hover:text-[#5148ff]"
                  >
                    Voir plus
                  </button>
                </header>

                <div class="space-y-4">
                  <div
                    class="grid items-center gap-3 rounded-[26px] bg-[#f6f8fc] px-5 py-3 text-xs font-semibold uppercase tracking-wide text-[#99a6bd]"
                    :style="{ gridTemplateColumns: gridTemplate }"
                  >
                    <span>Check Box</span>
                    <span>Nom Tache</span>
                    <span>Date Début</span>
                    <span>Date Fin</span>
                    <span>Membres</span>
                    <span>Status</span>
                    <span class="text-right">Actions</span>
                  </div>

                  <div class="space-y-3">
                    <div
                      v-for="task in section.tasks"
                      :key="task.id"
                      class="grid items-center gap-3 rounded-[26px] px-5 py-3 text-sm font-semibold text-[#3c4a63] shadow-[0_18px_44px_rgba(28,47,81,0.06)]"
                      :style="{ gridTemplateColumns: gridTemplate }"
                    >
                      <div class="flex items-center">
                        <span
                          class="flex h-5 w-5 items-center justify-center rounded-md border"
                          :class="task.checked ? 'border-[#0f7c90] bg-[#0f7c90] text-white' : 'border-[#d5deeb] bg-white'"
                        >
                          <svg
                            v-if="task.checked"
                            viewBox="0 0 14 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            class="h-3 w-3"
                          >
                            <path
                              d="M3.5 7.5 6 10l4.5-5"
                              stroke="currentColor"
                              stroke-width="2"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                        </span>
                      </div>

                      <div class="flex items-center gap-3">
                        <span
                          class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 border-white shadow-[0_6px_18px_rgba(28,47,81,0.12)]"
                          :style="{ background: task.avatar }"
                        />
                        <span class="text-[#2173a4]">{{ task.name }}</span>
                      </div>

                      <span class="text-sm font-semibold text-[#5b6b81]">
                        {{ task.start }}
                      </span>
                      <span
                        class="text-sm font-semibold"
                        :class="task.highlightEnd ? 'text-[#f05d61]' : 'text-[#5b6b81]'"
                      >
                        {{ task.end }}
                      </span>
                      <span class="text-sm font-semibold text-[#5b6b81]">
                        {{ task.members }}
                      </span>

                      <span
                        class="inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-semibold"
                        :class="statusStyles[task.statusType].badge"
                      >
                        <span
                          class="h-2 w-2 rounded-full"
                          :class="statusStyles[task.statusType].dot"
                        />
                        {{ task.status }}
                      </span>

                      <div class="flex items-center justify-end gap-3">
                        <button
                          type="button"
                          class="flex h-9 w-9 items-center justify-center rounded-full bg-[#e1f5ff] text-[#1779a3] transition hover:bg-[#c7ebff]"
                        >
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            class="h-5 w-5"
                          >
                            <path
                              d="m12.92 4.42 2.66 2.66m-8.25 8.25h-3.5v-3.5l8.25-8.25 3.5 3.5-8.25 8.25Z"
                              stroke="currentColor"
                              stroke-width="1.5"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                        </button>
                        <button
                          type="button"
                          class="flex h-9 w-9 items-center justify-center rounded-full bg-[#ffe6e6] text-[#f05d61] transition hover:bg-[#ffd5d5]"
                        >
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            class="h-5 w-5"
                          >
                            <path
                              d="M6 6.5v9a1.5 1.5 0 0 0 1.5 1.5h5a1.5 1.5 0 0 0 1.5-1.5v-9m-8 0h10m-8 0V5.5c0-.55.45-1 1-1h4c.55 0 1 .45 1 1v1m-5 4v3.5m3-3.5v3.5"
                              stroke="currentColor"
                              stroke-width="1.5"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M7.5 4.5h5"
                              stroke="currentColor"
                              stroke-width="1.5"
                              stroke-linecap="round"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </section>
      </div>
    </div>
    </main>

    <main
      v-else
      class="min-h-screen bg-[#f6f8fc] flex items-center justify-center px-6 py-12 lg:px-12"
    >
      <section
        class="w-full max-w-6xl grid gap-12 lg:grid-cols-[420px_minmax(0,1fr)] items-center"
      >
        <div
          class="bg-white rounded-[36px] px-10 py-12 shadow-[0_32px_72px_rgba(24,45,80,0.08)]"
        >
          <div class="flex flex-col gap-10">
            <header class="flex flex-col items-center gap-6">
              <img :src="logo" alt="Droply" class="h-20 w-20" />
              <h1 class="text-3xl font-semibold text-slate-900">
                {{ isSignup ? 'Inscription' : 'Connexion' }}
              </h1>
            </header>

            <div class="space-y-6">
              <div class="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-teal-200 hover:shadow-sm"
                >
                  <span class="flex h-5 w-5 items-center justify-center">
                    <svg viewBox="0 0 24 24" aria-hidden="true" class="h-5 w-5">
                      <path
                        fill="#EA4335"
                        d="M12 11.1v3.6h5.1a4.4 4.4 0 0 1-1.9 2.9l3.1 2.4c1.8-1.7 2.7-4.1 2.7-7.2 0-.7-.1-1.4-.2-2h-8.8Z"
                      />
                      <path
                        fill="#34A853"
                        d="M6.5 13.6l-.8.6-2.5 2C4.7 20 8.2 22 12 22c3 0 5.5-1 7.4-2.7l-3.1-2.4c-.8.6-1.8 1-3.2 1-2.5 0-4.6-1.7-5.4-4.3Z"
                      />
                      <path
                        fill="#4A90E2"
                        d="M3.2 7.6A10 10 0 0 0 2 12a10 10 0 0 0 1.3 4.9l3.2-2.5c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2l-3.3-2.8Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M12 4.1c1.6 0 3 .6 4 1.7l3-3A10 10 0 0 0 3.2 7.5l3.3 2.7C7.2 7.8 9.3 6.1 12 6.1Z"
                      />
                    </svg>
                  </span>
                  Google
                </button>
                <button
                  type="button"
                  class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#5b76ff]/50 hover:shadow-sm"
                >
                  <span
                    class="flex h-5 w-5 items-center justify-center rounded-full bg-[#5b76ff] font-semibold text-white"
                    >f</span
                  >
                  Facebook
                </button>
              </div>

              <div class="flex items-center gap-4 text-sm font-medium text-slate-400">
                <span class="h-px flex-1 bg-slate-200" />
                {{ isSignup ? 'Or' : 'Ou' }}
                <span class="h-px flex-1 bg-slate-200" />
              </div>

              <form class="space-y-6" @submit.prevent>
                <template v-if="isSignup">
                  <div class="space-y-3">
                    <label for="last-name" class="block text-sm font-semibold text-slate-700"
                      >Nom</label
                    >
                    <input
                      id="last-name"
                      type="text"
                      value="Dabo"
                      class="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-400 focus:bg-white focus:ring-2 focus:ring-teal-100"
                    />
                  </div>
                  <div class="space-y-3">
                    <label
                      for="first-name"
                      class="block text-sm font-semibold text-slate-700"
                      >Prénom</label
                    >
                    <input
                      id="first-name"
                      type="text"
                      value="Adama"
                      class="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-400 focus:bg-white focus:ring-2 focus:ring-teal-100"
                    />
                  </div>
                </template>

                <div class="space-y-3">
                  <label for="email" class="block text-sm font-semibold text-slate-700"
                    >Email</label
                  >
                  <input
                    id="email"
                    type="email"
                    placeholder="example@gmail.com"
                    class="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-400 focus:bg-white focus:ring-2 focus:ring-teal-100"
                  />
                </div>

                <div class="space-y-3">
                  <label
                    for="password"
                    class="block text-sm font-semibold text-slate-700"
                    >{{ isSignup ? 'Mot de Passe' : 'Mot de passe' }}</label
                  >
                  <div
                    class="flex h-12 items-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 focus-within:border-teal-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-100"
                  >
                    <input
                      id="password"
                      type="password"
                      value="********"
                      class="h-full w-full bg-transparent px-4 text-sm font-medium text-slate-700 outline-none"
                    />
                    <button
                      type="button"
                      class="flex h-full w-12 items-center justify-center text-slate-400 transition hover:text-teal-500"
                      aria-label="Afficher le mot de passe"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        class="h-5 w-5"
                      >
                        <path
                          d="M12 5c-6 0-9.5 6.5-9.5 6.5S6 18 12 18s9.5-6.5 9.5-6.5S18 5 12 5Z"
                          stroke="currentColor"
                          stroke-width="1.8"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M12 15.2a2.7 2.7 0 1 0 0-5.4 2.7 2.7 0 0 0 0 5.4Z"
                          stroke="currentColor"
                          stroke-width="1.8"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                <div
                  v-if="isSignup"
                  class="flex items-start gap-3 text-xs text-slate-500"
                >
                  <input
                    id="terms"
                    type="checkbox"
                    class="mt-1 h-4 w-4 rounded border-slate-300 text-[#276675] focus:ring-[#276675]"
                  />
                  <label for="terms" class="leading-5">
                    En créant un compte, vous acceptez les
                    <a
                      href="#"
                      class="font-semibold text-[#276675] hover:text-[#0c6b7b]"
                    >
                      Condition d'utilisation
                    </a>
                    , and our
                    <a
                      href="#"
                      class="font-semibold text-[#276675] hover:text-[#0c6b7b]"
                    >
                      politique de confidentialité.
                    </a>
                  </label>
                </div>

                <div
                  v-else
                  class="flex items-center justify-between text-sm text-slate-500"
                >
                  <label class="inline-flex items-center gap-2 font-medium">
                    <input
                      type="checkbox"
                      class="h-4 w-4 rounded border-slate-300 text-[#276675] focus:ring-[#276675]"
                    />
                    Se souvenir
                  </label>
                  <a
                    href="#"
                    class="font-semibold text-[#7067ff] hover:text-[#5148ff]"
                  >
                    Réinitialiser le mot de passe ?
                  </a>
                </div>

                <button
                  type="submit"
                  class="h-12 w-full rounded-2xl bg-[#0f7c90] text-sm font-semibold text-white transition hover:bg-[#0c6b7b] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#8bddec]/60"
                >
                  {{ isSignup ? 'Créer un compte' : 'Se connecter' }}
                </button>
              </form>
            </div>

            <p class="text-center text-sm text-slate-500">
              <template v-if="isSignup">
                Vous avez déjà un compte ?
                <button
                  type="button"
                  class="font-semibold text-[#7067ff] hover:text-[#5148ff]"
                  @click.prevent="navigate('/login')"
                >
                  S Connectez
                </button>
              </template>
              <template v-else>
                Vous n'avez pas encore de compte ?
                <button
                  type="button"
                  class="font-semibold text-[#7067ff] hover:text-[#5148ff]"
                  @click.prevent="navigate('/signup')"
                >
                  Créer compte
                </button>
              </template>
            </p>
          </div>
        </div>

        <div class="hidden lg:flex items-center justify-center">
          <img
            :src="isSignup ? registerIllustration : loginIllustration"
            :alt="
              isSignup
                ? 'Person registering illustration'
                : 'Person working illustration'
            "
            class="w-full max-w-[560px]"
          />
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import loginIllustration from './assets/login-illustration.svg'
import registerIllustration from './assets/register-illustration.svg'
import logo from './assets/logo.svg'

const path = ref(typeof window !== 'undefined' ? window.location.pathname : '/login')

const updatePath = () => {
  if (typeof window !== 'undefined') {
    path.value = window.location.pathname
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('popstate', updatePath)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('popstate', updatePath)
  }
})

const currentPage = computed(() => {
  if (path.value === '/signup') return 'signup'
  if (path.value === '/notification') return 'notification'
  if (path.value === '/calendar') return 'calendar'
  if (path.value === '/tasks') return 'tasks'
  return 'login'
})

const isSignup = computed(() => currentPage.value === 'signup')
const isNotification = computed(() => currentPage.value === 'notification')
const isCalendar = computed(() => currentPage.value === 'calendar')
const isTasks = computed(() => currentPage.value === 'tasks')
const isAppShell = computed(() => isNotification.value || isCalendar.value || isTasks.value)

const navigate = (to) => {
  if (typeof window !== 'undefined' && window.location.pathname !== to) {
    window.history.pushState({}, '', to)
    updatePath()
  }
}

const baseIconColor = 'text-[#205a82]'

const navItems = [
  { label: 'Dashboard', iconBg: 'bg-[#ecf4ff]', type: 'dashboard' },
  { label: 'Gestion Réservoirs', iconBg: 'bg-[#e9fbef]', type: 'reservoir' },
  { label: 'Gestion Utilisateurs', iconBg: 'bg-[#fff4ea]', type: 'users' },
  { label: 'Cartographie', iconBg: 'bg-[#f0f5ff]', type: 'map' },
  {
    label: 'Maintenance Planifié',
    iconBg: 'bg-[#f5f0ff]',
    iconBgActive: 'bg-white',
    iconColorActive: 'text-[#0f7c90]',
    activeClass: 'bg-[#0f7c90] text-white shadow-[0_20px_44px_rgba(15,124,144,0.25)]',
    type: 'calendar',
    to: '/calendar',
    routes: ['/calendar', '/tasks'],
  },
  {
    label: 'Notification',
    iconBg: 'bg-[#e3f7ff]',
    iconBgActive: 'bg-white',
    iconColorActive: 'text-[#135f7a]',
    activeClass: 'bg-[#e1f4ff] text-[#135f7a]',
    type: 'notification',
    to: '/notification',
  },
  { label: 'Paramètres', iconBg: 'bg-[#f4f8fb]', type: 'settings' },
]

const isNavActive = (item) => {
  if (item.routes) {
    return item.routes.includes(path.value)
  }
  if (item.to) {
    return item.to === path.value
  }
  return false
}

const taskTabs = ['Liste', 'Conseil', 'Chronologie']
const activeTaskTab = 'Liste'
const gridTemplate = '90px minmax(0,1fr) 150px 150px 140px 140px 130px'

const statusStyles = {
  pending: {
    badge: 'bg-[#ffe9dd] text-[#eb7d55]',
    dot: 'bg-[#eb7d55]',
  },
  progress: {
    badge: 'bg-[#e1f3ff] text-[#0f6f96]',
    dot: 'bg-[#0f6f96]',
  },
  done: {
    badge: 'bg-[#def6ea] text-[#2ba56a]',
    dot: 'bg-[#2ba56a]',
  },
}

const taskSections = [
  {
    title: 'A faire',
    tasks: [
      {
        id: 'todo-1',
        checked: false,
        name: 'Maintenance',
        start: '03/12/2021',
        end: '5/12/2021',
        highlightEnd: true,
        members: '5 Membre',
        status: 'En attente',
        statusType: 'pending',
        avatar: 'linear-gradient(135deg, #5b6b81, #889bb4)',
      },
      {
        id: 'todo-2',
        checked: false,
        name: 'Maintenance',
        start: '03/12/2021',
        end: '5/12/2021',
        highlightEnd: true,
        members: '5 Membre',
        status: 'En attente',
        statusType: 'pending',
        avatar: 'linear-gradient(135deg, #7284a2, #a4b4cb)',
      },
    ],
  },
  {
    title: 'En Cours',
    tasks: [
      {
        id: 'progress-1',
        checked: true,
        name: 'Maintenance',
        start: '03/12/2021',
        end: '5/12/2021',
        highlightEnd: true,
        members: '5 Membre',
        status: 'En cours',
        statusType: 'progress',
        avatar: 'linear-gradient(135deg, #6ea8ff, #6984ff)',
      },
      {
        id: 'progress-2',
        checked: true,
        name: 'Maintenance',
        start: '03/12/2021',
        end: '5/12/2021',
        highlightEnd: true,
        members: '5 Membre',
        status: 'En cours',
        statusType: 'progress',
        avatar: 'linear-gradient(135deg, #6cb8d6, #4f89c6)',
      },
    ],
  },
  {
    title: 'Terminer',
    tasks: [
      {
        id: 'done-1',
        checked: true,
        name: 'Maintenance',
        start: '01/12/2021',
        end: '3/12/2021',
        highlightEnd: false,
        members: '5 Membre',
        status: 'Done',
        statusType: 'done',
        avatar: 'linear-gradient(135deg, #64c9a5, #4aa18d)',
      },
      {
        id: 'done-2',
        checked: true,
        name: 'Maintenance',
        start: '01/12/2021',
        end: '3/12/2021',
        highlightEnd: false,
        members: '5 Membre',
        status: 'Done',
        statusType: 'done',
        avatar: 'linear-gradient(135deg, #7fd0bb, #4cb89d)',
      },
    ],
  },
]

const calendarTabs = ['Jour', 'Weekend', 'Mois', 'Année']
const activeCalendarTab = ref('Jour')
const calendarWeekdays = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']

const miniCalendarWeeks = [
  [
    { label: '29', isMuted: true },
    { label: '30', isMuted: true },
    { label: '1', isMuted: true },
    { label: '2', isMuted: true },
    { label: '3', isSelected: true },
    { label: '4' },
    { label: '5' },
  ],
  [
    { label: '6' },
    { label: '7' },
    { label: '8' },
    { label: '9' },
    { label: '10' },
    { label: '11' },
    { label: '12' },
  ],
  [
    { label: '13' },
    { label: '14' },
    { label: '15' },
    { label: '16' },
    { label: '17' },
    { label: '18' },
    { label: '19' },
  ],
  [
    { label: '20' },
    { label: '21' },
    { label: '22' },
    { label: '23' },
    { label: '24' },
    { label: '25' },
    { label: '26' },
  ],
  [
    { label: '27' },
    { label: '28' },
    { label: '29' },
    { label: '30' },
    { label: '31' },
    { label: '1', isMuted: true },
    { label: '2', isMuted: true },
  ],
]

const calendarTeams = [
  {
    name: 'Eddie Lobanovskiy',
    email: 'lobanovskiy@gmail.com',
    initials: 'EL',
    gradient: 'linear-gradient(135deg, #7da0ff, #6b6dff)',
  },
  {
    name: 'Alexey Stave',
    email: 'alexeyt@gmail.com',
    initials: 'AS',
    gradient: 'linear-gradient(135deg, #ff96c4, #ff75a0)',
  },
  {
    name: 'Anton Tkacheve',
    email: 'tkacheveanton@gmail.com',
    initials: 'AT',
    gradient: 'linear-gradient(135deg, #60dbce, #4ca0ff)',
  },
]

const calendarEventStyles = {
  maintenance: 'bg-[#0f7c90] text-white shadow-[0_12px_22px_rgba(15,124,144,0.25)]',
  holiday: 'bg-[#ff63d7] text-white shadow-[0_12px_22px_rgba(255,99,215,0.25)]',
  work: 'bg-[#ffb28a] text-white shadow-[0_12px_22px_rgba(255,178,138,0.25)]',
  celebration: 'bg-[#03bafc] text-white shadow-[0_12px_22px_rgba(3,186,252,0.25)]',
  christmas: 'bg-[#00b2d6] text-white shadow-[0_12px_22px_rgba(0,178,214,0.25)]',
  prayer: 'bg-[#1f8b4d] text-white shadow-[0_12px_22px_rgba(31,139,77,0.25)]',
  dinner: 'bg-[#006ba6] text-white shadow-[0_12px_22px_rgba(0,107,166,0.25)]',
}

const showAssignmentModal = ref(false)

const monthCalendarWeeks = [
  [
    { label: '29', isMuted: true },
    { label: '30', isMuted: true },
    { label: '01' },
    {
      label: '02',
      hasAccent: true,
      isToday: true,
      events: [
        { label: 'Voir maintenances', type: 'celebration' },
        { label: 'Heure de fête', type: 'holiday' },
        { label: 'Plus', type: 'more' },
      ],
    },
    { label: '03' },
    { label: '04' },
    { label: '05' },
  ],
  [
    { label: '06' },
    { label: '07' },
    { label: '08' },
    { label: '09' },
    { label: '10' },
    { label: '11' },
    { label: '12' },
  ],
  [
    { label: '13' },
    { label: '14' },
    { label: '15' },
    {
      label: '16',
      events: [{ label: 'Jour de travaille', type: 'work' }],
    },
    { label: '17' },
    { label: '18' },
    { label: '19' },
  ],
  [
    { label: '20' },
    {
      label: '21',
      events: [{ label: 'Maintenance', type: 'holiday' }],
    },
    { label: '22' },
    { label: '23' },
    { label: '24' },
    {
      label: '25',
      events: [{ label: 'Jour de Noël', type: 'christmas' }],
    },
    { label: '26' },
  ],
  [
    { label: '27' },
    { label: '28' },
    { label: '29' },
    { label: '30' },
    { label: '31' },
    { label: '01', isMuted: true },
    { label: '02', isMuted: true },
  ],
]

const dayTimeSlots = [
  '09.00 AM',
  '10.00 AM',
  '11.00 AM',
  '12.00 PM',
  '01.00 PM',
  '02.00 PM',
  '03.00 PM',
  '04.00 PM',
  '05.00 PM',
  '06.00 PM',
  '07.00 PM',
  '08.00 PM',
  '09.00 PM',
  '10.00 PM',
  '11.00 PM',
  '12.00 AM',
  '01.00 AM',
]

const dayEvents = [
  { label: 'Invited by friends', type: 'work', startIndex: 0 },
  { label: 'Prayer Time', type: 'celebration', startIndex: 2, align: 'right' },
  { label: 'Lunch Time', type: 'work', startIndex: 4, align: 'right' },
  { label: 'Prayer Time', type: 'prayer', startIndex: 8, align: 'left', offset: 12 },
  { label: 'Dinner Time', type: 'dinner', startIndex: 10, align: 'center', offset: 18 },
]

const setCalendarView = (tab) => {
  activeCalendarTab.value = tab
}

const assignmentTabs = ['Événement', 'Rappel', 'Tâche']
const activeAssignmentTab = ref('Événement')

const openAssignment = () => {
  showAssignmentModal.value = true
  activeCalendarTab.value = 'Mois'
}

const closeAssignment = () => {
  showAssignmentModal.value = false
}

const people = [
  {
    name: 'Alexey Stave',
    email: 'alexeyt1@gmail.com',
    initials: 'AS',
    gradient: 'linear-gradient(135deg, #77c3ff, #b195ff)',
    active: true,
  },
  {
    name: 'Anton Tkacheve',
    email: 'tkacheveanton@gmail.com',
    initials: 'AT',
    gradient: 'linear-gradient(135deg, #ffbc7d, #ff7fa4)',
    active: false,
  },
  {
    name: 'Eddie Lobanovskiy',
    email: 'lobanovskiy@gmail.com',
    initials: 'EL',
    gradient: 'linear-gradient(135deg, #72ddf7, #5778ff)',
    active: false,
  },
  {
    name: 'Alexey Stave',
    email: 'alexeyt1@gmail.com',
    initials: 'AS',
    gradient: 'linear-gradient(135deg, #ff8fb7, #ffbbf1)',
    active: false,
  },
  {
    name: 'Anton Tkacheve',
    email: 'tkacheveanton@gmail.com',
    initials: 'AT',
    gradient: 'linear-gradient(135deg, #5dd297, #4cb1ff)',
    active: false,
  },
  {
    name: 'Eddie Lobanovskiy',
    email: 'lobanovskiy@gmail.com',
    initials: 'EL',
    gradient: 'linear-gradient(135deg, #f2c37c, #f77f79)',
    active: false,
  },
  {
    name: 'Alexey Stave',
    email: 'alexeyt1@gmail.com',
    initials: 'AS',
    gradient: 'linear-gradient(135deg, #84b6ff, #7a6dff)',
    active: false,
  },
  {
    name: 'Anton Tkacheve',
    email: 'tkacheveanton@gmail.com',
    initials: 'AT',
    gradient: 'linear-gradient(135deg, #69d2c4, #5a9cff)',
    active: false,
  },
]

const notifications = [
  {
    name: 'Eddie Lobanovskiy',
    message: 'lorem uspsium uspsum lorem uspsum lorem uspsum lorem uspsum',
    time: "Aujourd'hui à 10h 00",
    initials: 'EL',
    gradient: 'linear-gradient(135deg, #72ddf7, #5778ff)',
  },
  {
    name: 'Alexey Stave',
    message: 'lorem uspsium uspsum lorem uspsum lorem uspsum lorem uspsum',
    time: "Aujourd'hui à 10h 00",
    initials: 'AS',
    gradient: 'linear-gradient(135deg, #ff8fb7, #ffbbf1)',
  },
  {
    name: 'Eddie Lobanovskiy',
    message: 'lorem uspsium uspsum lorem uspsum lorem uspsum lorem uspsum',
    time: "Aujourd'hui à 10h 00",
    initials: 'EL',
    gradient: 'linear-gradient(135deg, #72ddf7, #5778ff)',
  },
  {
    name: 'Alexey Stave',
    message: 'lorem uspsium uspsum lorem uspsum lorem uspsum lorem uspsum',
    time: "Aujourd'hui à 10h 00",
    initials: 'AS',
    gradient: 'linear-gradient(135deg, #ff8fb7, #ffbbf1)',
  },
]

const timeFilters = ['Jour', 'Weekend', 'Mois', 'Année']
const activeFilter = 'Année'
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
