<template>
  <Layout pageTitle="Overview">
    <main class="flex flex-col gap-6 flex-1">
      <section class="grid grid-cols-3 gap-6">
        <div id="Total-Revenue" class="flex flex-col rounded-3xl p-[18px] gap-5 bg-white">
          <div class="flex size-14 rounded-full bg-monday-blue/10 items-center justify-center">
            <img src="@/assets/images/icons/wallet-blue-fill.svg" class="size-6" alt="icon" />
          </div>
          <div class="flex flex-col gap-[6px]">
            <p class="font-semibold text-[32px]">Rp 950.360.005</p>
            <p class="font-medium text-lg text-monday-gray">Total Revenue</p>
          </div>
        </div>
        <div id="Total-Transactions" class="flex flex-col rounded-3xl p-[18px] gap-5 bg-white">
          <div class="flex size-14 rounded-full bg-monday-blue/10 items-center justify-center">
            <img
              src="@/assets/images/icons/document-text-blue-fill.svg"
              class="size-6"
              alt="icon"
            />
          </div>
          <div class="flex flex-col gap-[6px]">
            <p class="font-semibold text-[32px]">22.394</p>
            <p class="font-medium text-lg text-monday-gray">Total Transactions</p>
          </div>
        </div>
        <div id="Products-Sold" class="flex flex-col rounded-3xl p-[18px] gap-5 bg-white">
          <div class="flex size-[52px] rounded-full bg-monday-blue/10 items-center justify-center">
            <img src="@/assets/images/icons/bag-blue-fill.svg" class="size-6" alt="icon" />
          </div>
          <div class="flex flex-col gap-[6px]">
            <p class="font-semibold text-[32px]">189.394</p>
            <p class="font-medium text-lg text-monday-gray">Products Sold</p>
          </div>
        </div>
      </section>
      <div class="flex gap-6 flex-1">
        <section class="flex flex-col gap-6 w-[262px] shrink-0">
          <div class="flex flex-col rounded-3xl p-[18px] gap-9 blue-gradient">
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
            <div class="flex flex-col gap-[18px]">
              <div class="flex flex-col gap-[6px]">
                <p class="font-medium text-monday-lime-green-char">— Access Pro Featured</p>
                <p class="font-extrabold text-2xl text-white">
                  Track, Manage, and Distribute Stock Easily! 🎯
                </p>
              </div>
              <a
                href=""
                class="flex items-center justify-between rounded-2xl p-4 gap-[10px] bg-white"
              >
                <p class="font-semibold">Upgrade Now</p>
                <img
                  src="@/assets/images/icons/arrow-right-black.svg"
                  class="flex size-6 shrink-0"
                  alt="icon"
                />
              </a>
            </div>
          </div>
          <div class="flex flex-col rounded-3xl p-[18px] gap-9 bg-white">
            <div class="flex size-14 rounded-full bg-monday-blue/10 items-center justify-center">
              <img
                src="@/assets/images/icons/receive-square-blue-fill.svg"
                class="size-6"
                alt="icon"
              />
            </div>
            <div class="flex flex-col gap-[18px]">
              <div class="flex flex-col gap-[6px]">
                <p class="font-medium text-monday-blue">— Download Report</p>
                <p class="font-bold text-2xl">Download Your Sales Summary Instantly</p>
              </div>
              <a
                href=""
                class="flex items-center justify-between rounded-2xl p-4 gap-[10px] bg-monday-blue/10"
              >
                <p class="font-semibold text-monday-blue">Download Now</p>
                <img
                  src="@/assets/images/icons/arrow-right-blue.svg"
                  class="flex size-6 shrink-0"
                  alt="icon"
                />
              </a>
            </div>
          </div>
        </section>
        <section
          id="Lastest-Transaction"
          class="flex flex-col gap-5 flex-1 rounded-3xl p-[18px] bg-white"
        >
          <h2 class="font-bold text-xl">Lastest Transaction</h2>
          <div class="card-merchant flex flex-col rounded-2xl border border-monday-border">
            <div class="flex items-center justify-between p-4 gap-3 pb-5">
              <div
                class="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden"
              >
                <img
                  src="@/assets/images/icons/user-thin-grey.svg"
                  class="flex size-[42px] shrink-0"
                  alt="icon"
                />
              </div>
              <div class="flex flex-col gap-2 flex-1">
                <p class="font-semibold text-xl">Feri Ichsans</p>
                <p class="flex items-center gap-1 font-medium text-lg text-monday-gray">
                  <img
                    src="@/assets/images/icons/call-grey.svg"
                    class="size-6 flex shrink-0"
                    alt="icon"
                  />
                  <span>0812923920329</span>
                </p>
              </div>
              <div class="flex items-center gap-[6px]">
                <img
                  src="@/assets/images/icons/shop-black.svg"
                  class="size-6 flex shrink-0"
                  alt="icon"
                />
                <p class="font-semibold text-lg text-nowrap">Mazdo Merchant</p>
              </div>
            </div>
            <hr class="border-monday-border" />
            <div class="flex flex-col px-4 gap-5 py-5">
              <button data-expand="1-Product-Assigned" class="flex items-center justify-between">
                <p class="font-semibold text-lg">Product Assigned (3)</p>
                <img
                  src="@/assets/images/icons/arrow-circle-up.svg"
                  class="size-6 flex shrink-0 transition-300"
                  alt="icon"
                />
              </button>
              <div id="1-Product-Assigned" class="flex flex-col gap-5">
                <div class="card flex items-center justify-between gap-3">
                  <div class="flex items-center gap-3 w-full">
                    <div
                      class="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden"
                    >
                      <img
                        src="@/assets/images/thumbnails/magic-brush.png"
                        class="size-full object-contain"
                        alt="icon"
                      />
                    </div>
                    <div class="flex flex-col gap-2 flex-1">
                      <p class="font-semibold text-xl line-clamp-1">Magic Brush</p>
                      <p class="font-semibold text-xl text-monday-blue">
                        Rp 120.500
                        <span class="text-monday-gray">(2x)</span>
                      </p>
                    </div>
                  </div>
                  <div class="flex items-center gap-[6px] w-full">
                    <img
                      src="@/assets/images/icons/Makeup-black.svg"
                      class="size-6 flex shrink-0"
                      alt="icon"
                    />
                    <p class="font-semibold text-lg text-nowrap">Cosmetics</p>
                  </div>
                  <button
                    data-modal="Product-Details-Modal"
                    class="btn btn-primary-opacity min-w-[130px] font-semibold"
                  >
                    Details
                  </button>
                </div>
                <hr class="border-monday-border last:hidden" />
                <div class="card flex items-center justify-between gap-3">
                  <div class="flex items-center gap-3 w-full">
                    <div
                      class="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden"
                    >
                      <img
                        src="@/assets/images/thumbnails/magic-brush.png"
                        class="size-full object-contain"
                        alt="icon"
                      />
                    </div>
                    <div class="flex flex-col gap-2 flex-1">
                      <p class="font-semibold text-xl line-clamp-1">Magic Brush</p>
                      <p class="font-semibold text-xl text-monday-blue">
                        Rp 120.500
                        <span class="text-monday-gray">(2x)</span>
                      </p>
                    </div>
                  </div>
                  <div class="flex items-center gap-[6px] w-full">
                    <img
                      src="@/assets/images/icons/Makeup-black.svg"
                      class="size-6 flex shrink-0"
                      alt="icon"
                    />
                    <p class="font-semibold text-lg text-nowrap">Cosmetics</p>
                  </div>
                  <button
                    data-modal="Product-Details-Modal"
                    class="btn btn-primary-opacity min-w-[130px] font-semibold"
                  >
                    Details
                  </button>
                </div>
                <hr class="border-monday-border last:hidden" />
                <div class="card flex items-center justify-between gap-3">
                  <div class="flex items-center gap-3 w-full">
                    <div
                      class="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden"
                    >
                      <img
                        src="@/assets/images/thumbnails/magic-brush.png"
                        class="size-full object-contain"
                        alt="icon"
                      />
                    </div>
                    <div class="flex flex-col gap-2 flex-1">
                      <p class="font-semibold text-xl line-clamp-1">Magic Brush</p>
                      <p class="font-semibold text-xl text-monday-blue">
                        Rp 120.500
                        <span class="text-monday-gray">(2x)</span>
                      </p>
                    </div>
                  </div>
                  <div class="flex items-center gap-[6px] w-full">
                    <img
                      src="@/assets/images/icons/Makeup-black.svg"
                      class="size-6 flex shrink-0"
                      alt="icon"
                    />
                    <p class="font-semibold text-lg text-nowrap">Cosmetics</p>
                  </div>
                  <button
                    data-modal="Product-Details-Modal"
                    class="btn btn-primary-opacity min-w-[130px] font-semibold"
                  >
                    Details
                  </button>
                </div>
                <hr class="border-monday-border last:hidden" />
              </div>
            </div>
            <hr class="border-monday-border" />
            <div class="flex items-center justify-between px-4 py-5">
              <p class="flex items-center gap-1 font-semibold text-lg text-monday-gray">
                <img
                  src="@/assets/images/icons/money-grey.svg"
                  class="size-6 flex shrink-0"
                  alt="icon"
                />
                Grandtotal:
              </p>
              <p class="font-semibold text-xl text-monday-blue">Rp 1.384.000</p>
            </div>
          </div>
          <div class="card-merchant flex flex-col rounded-2xl border border-monday-border">
            <div class="flex items-center justify-between p-4 gap-3 pb-5">
              <div
                class="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden"
              >
                <img
                  src="@/assets/images/icons/user-thin-grey.svg"
                  class="flex size-[42px] shrink-0"
                  alt="icon"
                />
              </div>
              <div class="flex flex-col gap-2 flex-1">
                <p class="font-semibold text-xl">Gabila Teyna</p>
                <p class="flex items-center gap-1 font-medium text-lg text-monday-gray">
                  <img
                    src="@/assets/images/icons/call-grey.svg"
                    class="size-6 flex shrink-0"
                    alt="icon"
                  />
                  <span>0812923920329</span>
                </p>
              </div>
              <div class="flex items-center gap-[6px]">
                <img
                  src="@/assets/images/icons/shop-black.svg"
                  class="size-6 flex shrink-0"
                  alt="icon"
                />
                <p class="font-semibold text-lg text-nowrap">Mazdo Merchant</p>
              </div>
            </div>
            <hr class="border-monday-border" />
            <div class="flex flex-col px-4 gap-5 py-5">
              <button data-expand="2-Product-Assigned" class="flex items-center justify-between">
                <p class="font-semibold text-lg">Product Assigned (3)</p>
                <img
                  src="@/assets/images/icons/arrow-circle-up.svg"
                  class="size-6 flex shrink-0 transition-300"
                  alt="icon"
                />
              </button>
              <div id="2-Product-Assigned" class="flex flex-col gap-5">
                <div class="card flex items-center justify-between gap-3">
                  <div class="flex items-center gap-3 w-full">
                    <div
                      class="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden"
                    >
                      <img
                        src="@/assets/images/thumbnails/magic-brush.png"
                        class="size-full object-contain"
                        alt="icon"
                      />
                    </div>
                    <div class="flex flex-col gap-2 flex-1">
                      <p class="font-semibold text-xl line-clamp-1">Magic Brush</p>
                      <p class="font-semibold text-xl text-monday-blue">
                        Rp 120.500
                        <span class="text-monday-gray">(2x)</span>
                      </p>
                    </div>
                  </div>
                  <div class="flex items-center gap-[6px] w-full">
                    <img
                      src="@/assets/images/icons/Makeup-black.svg"
                      class="size-6 flex shrink-0"
                      alt="icon"
                    />
                    <p class="font-semibold text-lg text-nowrap">Cosmetics</p>
                  </div>
                  <button
                    data-modal="Product-Details-Modal"
                    class="btn btn-primary-opacity min-w-[130px] font-semibold"
                  >
                    Details
                  </button>
                </div>
                <hr class="border-monday-border last:hidden" />
                <div class="card flex items-center justify-between gap-3">
                  <div class="flex items-center gap-3 w-full">
                    <div
                      class="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden"
                    >
                      <img
                        src="@/assets/images/thumbnails/magic-brush.png"
                        class="size-full object-contain"
                        alt="icon"
                      />
                    </div>
                    <div class="flex flex-col gap-2 flex-1">
                      <p class="font-semibold text-xl line-clamp-1">Magic Brush</p>
                      <p class="font-semibold text-xl text-monday-blue">
                        Rp 120.500
                        <span class="text-monday-gray">(2x)</span>
                      </p>
                    </div>
                  </div>
                  <div class="flex items-center gap-[6px] w-full">
                    <img
                      src="@/assets/images/icons/Makeup-black.svg"
                      class="size-6 flex shrink-0"
                      alt="icon"
                    />
                    <p class="font-semibold text-lg text-nowrap">Cosmetics</p>
                  </div>
                  <button
                    data-modal="Product-Details-Modal"
                    class="btn btn-primary-opacity min-w-[130px] font-semibold"
                  >
                    Details
                  </button>
                </div>
                <hr class="border-monday-border last:hidden" />
                <div class="card flex items-center justify-between gap-3">
                  <div class="flex items-center gap-3 w-full">
                    <div
                      class="flex size-[86px] rounded-2xl bg-monday-background items-center justify-center overflow-hidden"
                    >
                      <img
                        src="@/assets/images/thumbnails/magic-brush.png"
                        class="size-full object-contain"
                        alt="icon"
                      />
                    </div>
                    <div class="flex flex-col gap-2 flex-1">
                      <p class="font-semibold text-xl line-clamp-1">Magic Brush</p>
                      <p class="font-semibold text-xl text-monday-blue">
                        Rp 120.500
                        <span class="text-monday-gray">(2x)</span>
                      </p>
                    </div>
                  </div>
                  <div class="flex items-center gap-[6px] w-full">
                    <img
                      src="@/assets/images/icons/Makeup-black.svg"
                      class="size-6 flex shrink-0"
                      alt="icon"
                    />
                    <p class="font-semibold text-lg text-nowrap">Cosmetics</p>
                  </div>
                  <button
                    data-modal="Product-Details-Modal"
                    class="btn btn-primary-opacity min-w-[130px] font-semibold"
                  >
                    Details
                  </button>
                </div>
                <hr class="border-monday-border last:hidden" />
              </div>
            </div>
            <hr class="border-monday-border" />
            <div class="flex items-center justify-between px-4 py-5">
              <p class="flex items-center gap-1 font-semibold text-lg text-monday-gray">
                <img
                  src="@/assets/images/icons/money-grey.svg"
                  class="size-6 flex shrink-0"
                  alt="icon"
                />
                Grandtotal:
              </p>
              <p class="font-semibold text-xl text-monday-blue">Rp 1.384.000</p>
            </div>
          </div>
          <div
            id="Empty-State"
            class="hidden flex flex-col flex-1 items-center justify-center rounded-[20px] border-dashed border-2 border-monday-gray gap-6"
          >
            <img
              src="@/assets/images/icons/document-text-grey.svg"
              class="size-[52px]"
              alt="icon"
            />
            <p class="font-semibold text-monday-gray">Oops, it looks like there's no data yet.</p>
          </div>
        </section>
      </div>
    </main>
  </Layout>
</template>

<script>
import Layout from '../components/Layout.vue'
export default {
  name: 'Overview',
  components: {
    Layout,
  },
}
</script>
