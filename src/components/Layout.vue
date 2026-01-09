<template>
  <div id="main-container" class="flex flex-1">
    <aside class="relative flex h-auto w-[280px] shrink-0 bg-white">
      <div class="flex flex-col fixed top-0 w-[280px] shrink-0 h-screen pt-[30px] px-4 gap-[30px]">
        <img src="@/assets/images/logos/logo.svg" class="h-8 w-fit" alt="logo" />
        <div
          class="flex flex-col gap-5 mb-5 overflow-y-scroll hide-scrollbar h-full overscroll-contain"
        >
          <nav class="flex flex-col gap-4">
            <p class="font-medium text-monday-gray">Main Menu</p>
            <ul class="flex flex-col gap-2">
              <li class="group active">
                <router-link
                  to="/overview"
                  class="flex items-center w-full min-h-14 gap-2 rounded-2xl overflow-hidden py-[10px] pl-4 group-[&.active]:bg-monday-blue/10 transition-300"
                >
                  <div class="relative flex size-6 shrink-0">
                    <img
                      src="@/assets/images/icons/home-black.svg"
                      class="size-6 absolute opacity-100 group-[&.active]:opacity-0 transition-300"
                      alt="icon"
                    />
                    <img
                      src="@/assets/images/icons/home-blue-fill.svg"
                      class="size-6 absolute opacity-0 group-[&.active]:opacity-100 transition-300"
                      alt="icon"
                    />
                  </div>
                  <p class="font-medium group-[&.active]:text-monday-blue transition-300 w-full">
                    Overview
                  </p>
                  <div
                    class="w-2 h-9 shrink-0 rounded-l-xl bg-monday-blue hidden group-[&.active]:flex transition-300"
                  ></div>
                </router-link>
              </li>
              <li class="group">
                <router-link
                  to="/manage-products"
                  class="flex items-center w-full min-h-14 gap-2 rounded-2xl overflow-hidden py-[10px] pl-4 group-[&.active]:bg-monday-blue/10 transition-300"
                >
                  <div class="relative flex size-6 shrink-0">
                    <img
                      src="@/assets/images/icons/bag-black.svg"
                      class="size-6 absolute opacity-100 group-[&.active]:opacity-0 transition-300"
                      alt="icon"
                    />
                    <img
                      src="@/assets/images/icons/bag-blue-fill.svg"
                      class="size-6 absolute opacity-0 group-[&.active]:opacity-100 transition-300"
                      alt="icon"
                    />
                  </div>
                  <p class="font-medium group-[&.active]:text-monday-blue transition-300 w-full">
                    Products
                  </p>
                  <div
                    class="w-2 h-9 shrink-0 rounded-l-xl bg-monday-blue hidden group-[&.active]:flex transition-300"
                  ></div>
                </router-link>
              </li>
              <li class="group">
                <a
                  href="manage-categories.html"
                  class="flex items-center w-full min-h-14 gap-2 rounded-2xl overflow-hidden py-[10px] pl-4 group-[&.active]:bg-monday-blue/10 transition-300"
                >
                  <div class="relative flex size-6 shrink-0">
                    <img
                      src="@/assets/images/icons/note-2-black.svg"
                      class="size-6 absolute opacity-100 group-[&.active]:opacity-0 transition-300"
                      alt="icon"
                    />
                    <img
                      src="@/assets/images/icons/note-2-blue-fill.svg"
                      class="size-6 absolute opacity-0 group-[&.active]:opacity-100 transition-300"
                      alt="icon"
                    />
                  </div>
                  <p class="font-medium group-[&.active]:text-monday-blue transition-300 w-full">
                    Categories
                  </p>
                  <div
                    class="w-2 h-9 shrink-0 rounded-l-xl bg-monday-blue hidden group-[&.active]:flex transition-300"
                  ></div>
                </a>
              </li>
              <li class="group">
                <a
                  href="manage-warehouse.html"
                  class="flex items-center w-full min-h-14 gap-2 rounded-2xl overflow-hidden py-[10px] pl-4 group-[&.active]:bg-monday-blue/10 transition-300"
                >
                  <div class="relative flex size-6 shrink-0">
                    <img
                      src="@/assets/images/icons/buildings-2-black.svg"
                      class="size-6 absolute opacity-100 group-[&.active]:opacity-0 transition-300"
                      alt="icon"
                    />
                    <img
                      src="@/assets/images/icons/buildings-2-blue-fill.svg"
                      class="size-6 absolute opacity-0 group-[&.active]:opacity-100 transition-300"
                      alt="icon"
                    />
                  </div>
                  <p class="font-medium group-[&.active]:text-monday-blue transition-300 w-full">
                    Warehouses
                  </p>
                  <div
                    class="w-2 h-9 shrink-0 rounded-l-xl bg-monday-blue hidden group-[&.active]:flex transition-300"
                  ></div>
                </a>
              </li>
              <li class="group">
                <a
                  href="manage-merchants.html"
                  class="flex items-center w-full min-h-14 gap-2 rounded-2xl overflow-hidden py-[10px] pl-4 group-[&.active]:bg-monday-blue/10 transition-300"
                >
                  <div class="relative flex size-6 shrink-0">
                    <img
                      src="@/assets/images/icons/shop-black.svg"
                      class="size-6 absolute opacity-100 group-[&.active]:opacity-0 transition-300"
                      alt="icon"
                    />
                    <img
                      src="@/assets/images/icons/shop-blue-fill.svg"
                      class="size-6 absolute opacity-0 group-[&.active]:opacity-100 transition-300"
                      alt="icon"
                    />
                  </div>
                  <p class="font-medium group-[&.active]:text-monday-blue transition-300 w-full">
                    Merchants
                  </p>
                  <div
                    class="w-2 h-9 shrink-0 rounded-l-xl bg-monday-blue hidden group-[&.active]:flex transition-300"
                  ></div>
                </a>
              </li>
            </ul>
          </nav>
          <nav class="flex flex-col gap-4">
            <p class="font-medium text-monday-gray">Account Settings</p>
            <ul class="flex flex-col gap-2">
              <li class="group">
                <a
                  href="manage-roles.html"
                  class="flex items-center w-full min-h-14 gap-2 rounded-2xl overflow-hidden py-[10px] pl-4 group-[&.active]:bg-monday-blue/10 transition-300"
                >
                  <div class="relative flex size-6 shrink-0">
                    <img
                      src="@/assets/images/icons/stickynote-black.svg"
                      class="size-6 absolute opacity-100 group-[&.active]:opacity-0 transition-300"
                      alt="icon"
                    />
                    <img
                      src="@/assets/images/icons/stickynote-blue-fill.svg"
                      class="size-6 absolute opacity-0 group-[&.active]:opacity-100 transition-300"
                      alt="icon"
                    />
                  </div>
                  <p class="font-medium group-[&.active]:text-monday-blue transition-300 w-full">
                    Roles
                  </p>
                  <div
                    class="w-2 h-9 shrink-0 rounded-l-xl bg-monday-blue hidden group-[&.active]:flex transition-300"
                  ></div>
                </a>
              </li>
              <li class="group flex flex-col">
                <button
                  data-expand="Manage-Users-Accordion"
                  class="flex items-center w-full min-h-14 gap-2 rounded-2xl overflow-hidden py-[10px] pl-4 group-[&.active]:bg-monday-blue/10 transition-300"
                >
                  <div class="relative flex size-6 shrink-0">
                    <img
                      src="@/assets/images/icons/user-square-black.svg"
                      class="size-6 absolute opacity-100 group-[&.active]:opacity-0 transition-300"
                      alt="icon"
                    />
                  </div>
                  <p
                    class="font-medium group-[&.active]:text-monday-blue transition-300 w-full text-left"
                  >
                    Manage User
                  </p>
                  <img
                    src="@/assets/images/icons/arrow-circle-up.svg"
                    class="size-6 flex shrink-0 transition-300"
                    alt="icon"
                  />
                </button>
                <div id="Manage-Users-Accordion" class="flex">
                  <div class="flex w-[56px] shrink-0 justify-end items-start">
                    <img
                      src="@/assets/images/icons/accordion-branch.svg"
                      class="w-[28px]"
                      alt="icon"
                    />
                  </div>
                  <ul class="flex flex-col gap-1 w-full">
                    <li class="group">
                      <a
                        href="manage-users-list.html"
                        class="flex items-center w-full min-h-14 gap-2 rounded-2xl overflow-hidden py-[10px] pl-4 group-[&.active]:bg-monday-blue/10 transition-300"
                      >
                        <div class="relative flex size-6 shrink-0">
                          <img
                            src="@/assets/images/icons/profile-2user-black.svg"
                            class="size-6 absolute opacity-100 group-[&.active]:opacity-0 transition-300"
                            alt="icon"
                          />
                          <img
                            src="@/assets/images/icons/profile-2user-blue-fill.svg"
                            class="size-6 absolute opacity-0 group-[&.active]:opacity-100 transition-300"
                            alt="icon"
                          />
                        </div>
                        <p
                          class="font-medium group-[&.active]:text-monday-blue transition-300 w-full"
                        >
                          Users List
                        </p>
                        <div
                          class="w-2 h-9 shrink-0 rounded-l-xl bg-monday-blue hidden group-[&.active]:flex transition-300"
                        ></div>
                      </a>
                    </li>
                    <li class="group">
                      <a
                        href="manage-users-role.html"
                        class="flex items-center w-full min-h-14 gap-2 rounded-2xl overflow-hidden py-[10px] pl-4 group-[&.active]:bg-monday-blue/10 transition-300"
                      >
                        <div class="relative flex size-6 shrink-0">
                          <img
                            src="@/assets/images/icons/profile-tick-black.svg"
                            class="size-6 absolute opacity-100 group-[&.active]:opacity-0 transition-300"
                            alt="icon"
                          />
                          <img
                            src="@/assets/images/icons/profile-tick-blue.svg"
                            class="size-6 absolute opacity-0 group-[&.active]:opacity-100 transition-300"
                            alt="icon"
                          />
                        </div>
                        <p
                          class="font-medium group-[&.active]:text-monday-blue transition-300 w-full"
                        >
                          Assign Role
                        </p>
                        <div
                          class="w-2 h-9 shrink-0 rounded-l-xl bg-monday-blue hidden group-[&.active]:flex transition-300"
                        ></div>
                      </a>
                    </li>
                  </ul>
                </div>
              </li>
              <li class="group">
                <a
                  href="#"
                  class="flex items-center w-full min-h-14 gap-2 rounded-2xl overflow-hidden py-[10px] pl-4 group-[&.active]:bg-monday-blue/10 transition-300"
                >
                  <div class="relative flex size-6 shrink-0">
                    <img
                      src="@/assets/images/icons/setting-black.svg"
                      class="size-6 absolute opacity-100 group-[&.active]:opacity-0 transition-300"
                      alt="icon"
                    />
                    <img
                      src="@/assets/images/icons/setting-black.svg"
                      class="size-6 absolute opacity-0 group-[&.active]:opacity-100 transition-300"
                      alt="icon"
                    />
                  </div>
                  <p class="font-medium group-[&.active]:text-monday-blue transition-300 w-full">
                    Settings
                  </p>
                  <div
                    class="w-2 h-9 shrink-0 rounded-l-xl bg-monday-blue hidden group-[&.active]:flex transition-300"
                  ></div>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </aside>
    <div id="Content" class="flex flex-col flex-1 p-6 pt-0">
      <div id="Top-Bar" class="flex items-center w-full gap-6 mt-[30px] mb-6">
        <div class="flex items-center gap-6 h-[92px] bg-white w-full rounded-3xl p-[18px]">
          <div class="flex flex-col gap-[6px] w-full">
            <h1 class="font-bold text-2xl">{{ pageTitle }}</h1>
            <router-link
              v-if="breadcrumbText"
              :to="breadcrumbLink"
              class="text-monday-gray font-semibold flex items-center gap-[6px]"
            >
              <img
                src="@/assets/images/icons/arrow-left-grey.svg"
                class="size-4 flex items-center"
                alt="icon"
              />
              {{ breadcrumbText }}
            </router-link>
          </div>
          <div class="flex items-center flex-nowrap gap-3">
            <a href="#">
              <div
                class="flex size-14 rounded-full bg-monday-gray-background items-center justify-center overflow-hidden"
              >
                <img
                  src="@/assets/images/icons/search-normal-black.svg"
                  class="size-6"
                  alt="icon"
                />
              </div>
            </a>
            <a href="#">
              <div
                class="flex size-14 rounded-full bg-monday-gray-background items-center justify-center overflow-hidden"
              >
                <img src="@/assets/images/icons/notification-black.svg" class="size-6" alt="icon" />
              </div>
            </a>
            <div class="relative w-fit">
              <div
                class="flex size-14 rounded-full bg-monday-lime-green items-center justify-center overflow-hidden"
              >
                <img src="@/assets/images/icons/crown-black-fill.svg" class="size-6" alt="icon" />
              </div>
              <p
                class="absolute transform -translate-x-1/2 left-1/2 -bottom-2 rounded-[20px] py-1 px-2 bg-monday-black text-white w-fit font-extrabold text-[8px]"
              >
                PRO
              </p>
            </div>
          </div>
        </div>
        <div class="flex items-center gap-3 h-[92px] bg-white w-fit rounded-3xl p-[18px]">
          <div class="flex rounded-full overflow-hidden size-14">
            <img
              src="@/assets/images/photos/photos-1.png"
              class="size-full object-cover"
              alt="photo"
            />
          </div>
          <div class="flex flex-col gap-1 min-w-[120px] max-w-[160px] w-fit">
            <p class="font-semibold">Bimore W</p>
            <p class="flex items-center gap-1 font-medium text-monday-gray">
              <img src="@/assets/images/icons/user-grey.svg" class="size-4" alt="icon" />
              Manager
            </p>
          </div>
          <a href="merchant-overview.html" class="flex w-6">
            <img src="@/assets/images/icons/logout.svg" class="flex size-6 shrink-0" alt="icon" />
          </a>
        </div>
      </div>
      <slot />
    </div>
  </div>
</template>

<script>
export default {
  name: 'Layout',
  props: {
    pageTitle: {
      type: String,
      default: 'Dashboard',
    },
    breadcrumbText: {
      type: String,
      default: null,
    },
    breadcrumbLink: {
      type: String,
      default: '/login',
    },
  },
}
</script>
