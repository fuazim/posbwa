<template>
  <Layout pageTitle="Manage Products">
    <main class="flex flex-col gap-6 flex-1">
      <section id="Products" class="flex flex-col gap-6 flex-1 rounded-3xl p-[18px] px-0 bg-white">
        <div id="Header" class="flex items-center justify-between px-[18px]">
          <div class="flex flex-col gap-[6px]">
            <p class="flex items-center gap-[6px]">
              <img
                src="../assets/images/icons/bag-black.svg"
                class="size-6 flex shrink-0"
                alt="icon"
              />
              <span class="font-semibold text-2xl">20 Total Products</span>
            </p>
            <p class="font-semibold text-lg text-monday-gray">
              View and update your product list here.
            </p>
          </div>
          <router-link to="/add-products" class="btn btn-primary font-semibold">
            Add New
            <img
              src="../assets/images/icons/add-square-white.svg"
              class="flex sixe-6 shrink-0"
              alt="icon"
            />
          </router-link>
        </div>
        <hr class="border-monday-border" />
        <div id="Product-List" class="flex flex-col px-4 gap-5 flex-1">
          <div class="flex items-center justify-between">
            <p class="font-semibold text-xl">All Products</p>
          </div>
          <div class="flex flex-col gap-5">
            <div class="card flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 w-[380px] shrink-0">
                <div
                  class="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden"
                >
                  <img
                    src="../assets/images/thumbnails/magic-brush.png"
                    class="size-full object-contain"
                    alt="icon"
                  />
                </div>
                <div class="flex flex-col gap-2 flex-1">
                  <p class="font-semibold text-xl w-[282px] truncate">Magic Brush</p>
                  <p class="font-semibold text-xl text-monday-blue">Rp 120.500</p>
                </div>
              </div>
              <div class="flex items-center gap-[6px] min-w-[212px]">
                <img
                  src="../assets/images/icons/Makeup-black.svg"
                  class="size-6 flex shrink-0"
                  alt="icon"
                />
                <p class="font-semibold text-lg text-nowrap">Cosmetics</p>
              </div>
              <div class="flex items-center gap-4">
                <button
                  data-modal="Product-Details-Modal"
                  class="btn btn-primary-opacity min-w-[130px] font-semibold"
                >
                  Details
                </button>
                <router-link to="/edit-products" class="btn btn-black min-w-[130px] font-semibold">
                  <img
                    src="@/assets/images/icons/edit-white.svg"
                    class="flex size-6 shrink-0"
                    alt="icon"
                  />
                  Edit
                </router-link>
              </div>
            </div>
            <hr class="border-monday-border last:hidden" />
            <div class="card flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 w-[380px] shrink-0">
                <div
                  class="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden"
                >
                  <img
                    src="../assets/images/thumbnails/lipstick.png"
                    class="size-full object-contain"
                    alt="icon"
                  />
                </div>
                <div class="flex flex-col gap-2 flex-1">
                  <p class="font-semibold text-xl w-[282px] truncate">Wonderful Lipstick</p>
                  <p class="font-semibold text-xl text-monday-blue">Rp 120.500</p>
                </div>
              </div>
              <div class="flex items-center gap-[6px] min-w-[212px]">
                <img
                  src="../assets/images/icons/Makeup-black.svg"
                  class="size-6 flex shrink-0"
                  alt="icon"
                />
                <p class="font-semibold text-lg text-nowrap">Cosmetics</p>
              </div>
              <div class="flex items-center gap-4">
                <button
                  data-modal="Product-Details-Modal"
                  class="btn btn-primary-opacity min-w-[130px] font-semibold"
                >
                  Details
                </button>
                <a href="edit-products.html" class="btn btn-black min-w-[130px] font-semibold">
                  <img
                    src="../assets/images/icons/edit-white.svg"
                    class="flex size-6 shrink-0"
                    alt="icon"
                  />
                  Edit
                </a>
              </div>
            </div>
            <hr class="border-monday-border last:hidden" />
            <div class="card flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 w-[380px] shrink-0">
                <div
                  class="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden"
                >
                  <img
                    src="../assets/images/thumbnails/smartwatch.png"
                    class="size-full object-contain"
                    alt="icon"
                  />
                </div>
                <div class="flex flex-col gap-2 flex-1">
                  <p class="font-semibold text-xl w-[282px] truncate">Smartwatch Black Color</p>
                  <p class="font-semibold text-xl text-monday-blue">Rp 120.500</p>
                </div>
              </div>
              <div class="flex items-center gap-[6px] min-w-[212px]">
                <img
                  src="../assets/images/icons/watch-black.svg"
                  class="size-6 flex shrink-0"
                  alt="icon"
                />
                <p class="font-semibold text-lg text-nowrap">Wristwatch</p>
              </div>
              <div class="flex items-center gap-4">
                <button
                  data-modal="Product-Details-Modal"
                  class="btn btn-primary-opacity min-w-[130px] font-semibold"
                >
                  Details
                </button>
                <a href="edit-products.html" class="btn btn-black min-w-[130px] font-semibold">
                  <img
                    src="../assets/images/icons/edit-white.svg"
                    class="flex size-6 shrink-0"
                    alt="icon"
                  />
                  Edit
                </a>
              </div>
            </div>
            <hr class="border-monday-border last:hidden" />
            <div class="card flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 w-[380px] shrink-0">
                <div
                  class="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden"
                >
                  <img
                    src="../assets/images/thumbnails/printer.png"
                    class="size-full object-contain"
                    alt="icon"
                  />
                </div>
                <div class="flex flex-col gap-2 flex-1">
                  <p class="font-semibold text-xl w-[282px] truncate">Mazdo Printer 2.0</p>
                  <p class="font-semibold text-xl text-monday-blue">Rp 120.500</p>
                </div>
              </div>
              <div class="flex items-center gap-[6px] min-w-[212px]">
                <img
                  src="../assets/images/icons/printer-black.svg"
                  class="size-6 flex shrink-0"
                  alt="icon"
                />
                <p class="font-semibold text-lg text-nowrap">Printer</p>
              </div>
              <div class="flex items-center gap-4">
                <button
                  data-modal="Product-Details-Modal"
                  class="btn btn-primary-opacity min-w-[130px] font-semibold"
                >
                  Details
                </button>
                <a href="edit-products.html" class="btn btn-black min-w-[130px] font-semibold">
                  <img
                    src="../assets/images/icons/edit-white.svg"
                    class="flex size-6 shrink-0"
                    alt="icon"
                  />
                  Edit
                </a>
              </div>
            </div>
            <hr class="border-monday-border last:hidden" />
            <div class="card flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 w-[380px] shrink-0">
                <div
                  class="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden"
                >
                  <img
                    src="../assets/images/thumbnails/smartwatch-white.png"
                    class="size-full object-contain"
                    alt="icon"
                  />
                </div>
                <div class="flex flex-col gap-2 flex-1">
                  <p class="font-semibold text-xl w-[282px] truncate">Smartwatch White Color</p>
                  <p class="font-semibold text-xl text-monday-blue">Rp 120.500</p>
                </div>
              </div>
              <div class="flex items-center gap-[6px] min-w-[212px]">
                <img
                  src="../assets/images/icons/watch-black.svg"
                  class="size-6 flex shrink-0"
                  alt="icon"
                />
                <p class="font-semibold text-lg text-nowrap">Wristwatch</p>
              </div>
              <div class="flex items-center gap-4">
                <button
                  data-modal="Product-Details-Modal"
                  class="btn btn-primary-opacity min-w-[130px] font-semibold"
                >
                  Details
                </button>
                <a href="edit-products.html" class="btn btn-black min-w-[130px] font-semibold">
                  <img
                    src="../assets/images/icons/edit-white.svg"
                    class="flex size-6 shrink-0"
                    alt="icon"
                  />
                  Edit
                </a>
              </div>
            </div>
            <hr class="border-monday-border last:hidden" />
          </div>
          <div
            id="Empty-State"
            class="hidden flex flex-col flex-1 items-center justify-center rounded-[20px] border-dashed border-2 border-monday-gray gap-6"
          >
            <img
              src="../assets/images/icons/document-text-grey.svg"
              class="size-[52px]"
              alt="icon"
            />
            <p class="font-semibold text-monday-gray">Oops, it looks like there's no data yet.</p>
          </div>
        </div>
      </section>
    </main>
  </Layout>
  <div
    id="Product-Details-Modal"
    class="modal hidden flex flex-1 items-center justify-center h-full fixed top w-full"
  >
    <div data-close-modal class="backdrop absolute w-full h-full bg-[#292D32B2]"></div>
    <div class="relative flex flex-col w-[406px] shrink-0 rounded-3xl p-[18px] gap-5 bg-white">
      <div class="modal-header flex items-center justify-between">
        <p class="font-semibold text-xl">Product Details</p>
        <button
          data-close-modal
          class="flex size-14 rounded-full items-center justify-center bg-monday-gray-background"
        >
          <img src="@/assets/images/icons/close-circle-black.svg" class="size-6" alt="icon" />
        </button>
      </div>
      <div class="modal-content flex flex-col rounded-3xl border border-monday-border p-4 gap-5">
        <div class="flex items-center justify-between">
          <div class="flex flex-col gap-2">
            <p class="flex items-center gap-[6px] font-semibold text-lg">
              <img
                src="../assets/images/icons/printer-black.svg"
                class="size-6 flex shrink-0"
                alt="icon"
              />
              Printer
            </p>
            <p class="font-bold text-lg">Mazdo Prinder 2.0</p>
            <p class="font-semibold text-[17px] text-monday-blue">Rp 120.500</p>
          </div>
          <div
            class="flex size-[100px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden"
          >
            <img
              src="../assets/images/thumbnails/printer.png"
              class="size-full object-contain"
              alt="icon"
            />
          </div>
        </div>
        <hr class="border-monday-border" />
        <div>
          <p class="font-medium text-sm text-monday-gray">Product About</p>
          <p class="font-semibold leading-[160%]">
            A printer is an essential device for printing documents, photos, and various other
            needs. There are several common types of printers, such as inkjet, laser, and thermal
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Layout from '@/components/Layout.vue'
export default {
  name: 'ManageProducts',
  components: {
    Layout,
  },
}
</script>
