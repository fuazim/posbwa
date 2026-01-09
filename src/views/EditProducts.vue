<template>
  <Layout
    pageTitle="Edit Products"
    breadcrumbText="Manage Products"
    breadcrumbLink="/manage-products"
  >
    <main class="flex flex-col gap-6 flex-1">
      <div class="flex gap-6">
        <form
          action="manage-products.html"
          class="flex flex-col w-full rounded-3xl p-[18px] gap-5 bg-white"
        >
          <h2 class="font-semibold text-xl capitalize">Edit the form</h2>
          <div class="flex items-center justify-between w-full">
            <div
              class="group relative flex size-[100px] rounded-2xl overflow-hidden items-center justify-center bg-monday-background"
            >
              <img
                id="Thumbnail"
                src="@/assets/images/thumbnails/smartwatch.png"
                data-original="@/assets/images/thumbnails/smartwatch.png"
                class="size-full object-cover"
                alt="icon"
              />
              <input
                type="file"
                name="test"
                id="File-Input"
                accept="image/*"
                class="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
            <div class="flex gap-4">
              <button
                type="button"
                id="Change-Photo"
                class="btn btn-black w-[152px] font-semibold text-nowrap"
              >
                Change Photo
              </button>
            </div>
          </div>
          <label
            class="group relative rounded-3xl border-[1.5px] border-monday-border focus-within:border-monday-black transition-300 overflow-hidden"
          >
            <div
              class="flex items-center pr-4 absolute transform -translate-y-1/2 top-1/2 left-6 border-r-[1.5px] border-monday-border"
            >
              <img
                src="@/assets/images/icons/strongbox-grey.svg"
                class="flex size-6 shrink-0"
                alt="icon"
              />
            </div>
            <p
              class="placeholder font-medium text-monday-gray text-sm absolute -translate-y-1/2 left-[81px] top-[25px] group-has-[:invalid]:top-[36px] group-focus-within:top-[25px] transition-300"
            >
              Select Popularity
            </p>
            <select
              name=""
              id=""
              required
              class="appearance-none w-full h-[72px] font-semibold text-lg outline-none pl-20 pr-6 pb-[14.5px] pt-[32px]"
            >
              <option hidden></option>
              <option value="" selected>Popular</option>
              <option value="">Popular</option>
            </select>
            <img
              src="@/assets/images/icons/arrow-down-grey.svg"
              class="absolute transform -translate-y-1/2 top-1/2 right-6 size-6"
              alt="icon"
            />
          </label>
          <label class="group relative">
            <div
              class="flex items-center pr-4 absolute transform -translate-y-1/2 top-1/2 left-6 border-r-[1.5px] border-monday-border"
            >
              <img
                src="@/assets/images/icons/bag-grey.svg"
                class="flex size-6 shrink-0"
                alt="icon"
              />
            </div>
            <p
              class="placeholder font-medium text-monday-gray text-sm absolute -translate-y-1/2 left-[81px] top-[25px] group-has-[:placeholder-shown]:top-[36px] group-focus-within:top-[25px] transition-300"
            >
              Product Name
            </p>
            <input
              type="text"
              value="Smartwatch Black 2.0"
              class="appearance-none w-full h-[72px] font-semibold text-lg rounded-3xl border-[1.5px] border-monday-border pl-20 pr-6 pb-[14.5px] pt-[34.5px] placeholder-shown:pt-[14.5px] focus:border-monday-black transition-300"
              placeholder=""
            />
          </label>
          <label class="group relative">
            <div
              class="flex items-center pr-4 absolute transform -translate-y-1/2 top-1/2 left-6 border-r-[1.5px] border-monday-border"
            >
              <img
                src="@/assets/images/icons/moneys-grey.svg"
                class="flex size-6 shrink-0"
                alt="icon"
              />
            </div>
            <p
              class="placeholder font-medium text-monday-gray text-sm absolute -translate-y-1/2 left-[81px] top-[25px] group-has-[:placeholder-shown]:top-[36px] group-focus-within:top-[25px] transition-300"
            >
              Product Price
            </p>
            <input
              type="number"
              value="316500"
              class="appearance-none w-full h-[72px] font-semibold text-lg rounded-3xl border-[1.5px] border-monday-border pl-20 pr-6 pb-[14.5px] pt-[34.5px] placeholder-shown:pt-[14.5px] focus:border-monday-black transition-300"
              placeholder=""
            />
          </label>
          <label
            class="group relative rounded-3xl border-[1.5px] border-monday-border focus-within:border-monday-black transition-300 overflow-hidden"
          >
            <div
              class="flex items-center pr-4 absolute transform -translate-y-1/2 top-1/2 left-6 border-r-[1.5px] border-monday-border"
            >
              <img
                src="@/assets/images/icons/note-2-grey.svg"
                class="flex size-6 shrink-0"
                alt="icon"
              />
            </div>
            <p
              class="placeholder font-medium text-monday-gray text-sm absolute -translate-y-1/2 left-[81px] top-[25px] group-has-[:invalid]:top-[36px] group-focus-within:top-[25px] transition-300"
            >
              Product Category
            </p>
            <select
              name=""
              id=""
              required
              class="appearance-none w-full h-[72px] font-semibold text-lg outline-none pl-20 pr-6 pb-[14.5px] pt-[32px]"
            >
              <option hidden></option>
              <option value="" selected>Wristwatch</option>
              <option value="">Wristwatch</option>
            </select>
            <img
              src="@/assets/images/icons/arrow-down-grey.svg"
              class="absolute transform -translate-y-1/2 top-1/2 right-6 size-6"
              alt="icon"
            />
          </label>
          <label
            class="flex py-4 px-6 rounded-3xl border-[1.5px] border-monday-border focus-within:border-monday-black transition-300"
          >
            <div class="flex h-full pr-4 border-r-[1.5px] border-monday-border">
              <img
                src="@/assets/images/icons/menu-board-grey.svg"
                class="flex size-6 shrink-0"
                alt="icon"
              />
            </div>
            <div class="flex flex-col gap-[6px] pl-4 w-full">
              <p class="placeholder font-medium text-monday-gray text-sm">Product About</p>
              <textarea
                class="appearance-none outline-none w-full font-semibold text-lg leading-[160%]"
                rows="5"
                placeholder=""
              >
A digital watch is a timekeeping device that displays time electronically on an LED or LCD screen. It offers features like alarms, stopwatch, and smartphone connectivity.
                                    </textarea
              >
            </div>
          </label>
          <div class="flex items-center justify-end gap-4">
            <a href="manage-products.html" class="btn btn-red font-semibold"> Cancel </a>
            <button type="submit" class="btn btn-primary font-semibold">Save Changes</button>
          </div>
        </form>
        <div class="flex flex-col w-[392px] shrink-0 h-fit rounded-3xl p-[18px] gap-3 bg-white">
          <p class="font-semibold">Quick Guide to Edit Products</p>
          <ul class="flex flex-col gap-4">
            <li class="flex gap-[6px]">
              <img
                src="@/assets/images/icons/Checklist-green-circle.svg"
                class="flex size-6 shrink-0"
                alt="icon"
              />
              <p class="font-medium leading-[140%]">Update Product Photos if Necessary</p>
            </li>
            <li class="flex gap-[6px]">
              <img
                src="@/assets/images/icons/Checklist-green-circle.svg"
                class="flex size-6 shrink-0"
                alt="icon"
              />
              <p class="font-medium leading-[140%]">
                Use a Clear and Relevant Product Name for Clarity Lorem Ipsum
              </p>
            </li>
            <li class="flex gap-[6px]">
              <img
                src="@/assets/images/icons/Checklist-green-circle.svg"
                class="flex size-6 shrink-0"
                alt="icon"
              />
              <p class="font-medium leading-[140%]">
                Verify the Product Category is Correct and Accurate Lorem Ipsum
              </p>
            </li>
            <li class="flex gap-[6px]">
              <img
                src="@/assets/images/icons/Checklist-green-circle.svg"
                class="flex size-6 shrink-0"
                alt="icon"
              />
              <p class="font-medium leading-[140%]">
                Replace Images if They Exceed 2MB in Size Lorem Ipsum Color
              </p>
            </li>
            <li class="flex gap-[6px]">
              <img
                src="@/assets/images/icons/Checklist-green-circle.svg"
                class="flex size-6 shrink-0"
                alt="icon"
              />
              <p class="font-medium leading-[140%]">
                Double-Check Everything Before Saving Changes Lorem Ipsum Color
              </p>
            </li>
          </ul>
        </div>
      </div>
    </main>
  </Layout>
</template>

<script>
import Layout from '../components/Layout.vue'
export default {
  name: 'EditProducts',
  components: {
    Layout,
  },
}
</script>
