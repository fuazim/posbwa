<template>
  <main class="flex flex-1 h-screen items-center">
    <div
      class="flex flex-col h-screen overflow-hidden rounded-tr-[32px] pl-[30px] pt-[46px] w-[685px] shrink-0 blue-gradient"
    >
      <p class="font-semibold text-lg text-monday-lime-green-char">— Manage Stock and Merchants</p>
      <p class="font-extrabold text-[42px] uppercase text-white mt-4 mb-[30px]">
        Optimized Inventory,<br />Effortless Workflow
      </p>
      <div class="flex flex-1 overflow-hidden rounded-tl-[20px]">
        <img
          src="@/assets/images/backgrounds/bg-image-1.png"
          class="size-full object-cover object-left-top"
          alt="image"
        />
      </div>
    </div>
    <div class="flex flex-1 items-center justify-center">
      <form
        action="/overview"
        class="flex flex-col w-[435px] shrink-0 rounded-3xl gap-10 p-6 bg-white"
      >
        <img src="@/assets/images/logos/logo.svg" class="w-[203px] mx-auto" alt="logo" />
        <div class="flex flex-col gap-[30px]">
          <div class="flex flex-col gap-3 text-center">
            <p class="font-semibold text-2xl">Hey, Welcome Back!</p>
            <p class="font-medium text-monday-gray">Login to your account to continue!</p>
          </div>
          <div class="flex flex-col gap-4 w-full">
            <label class="group relative">
              <div
                class="flex items-center pr-4 absolute transform -translate-y-1/2 top-1/2 left-6 border-r-[1.5px] border-monday-border"
              >
                <img
                  src="@/assets/images/icons/sms-grey.svg"
                  class="flex size-6 shrink-0"
                  alt="icon"
                />
              </div>
              <p
                class="placeholder font-medium text-monday-gray text-sm absolute -translate-y-1/2 left-[81px] top-[25px] group-has-[:placeholder-shown]:top-[36px] group-focus-within:top-[25px] transition-300"
              >
                Your email address
              </p>
              <input
                type="email"
                class="appearance-none w-full h-[72px] font-semibold text-lg rounded-3xl border-[1.5px] border-monday-border pl-20 pr-6 pb-[14.5px] pt-[34.5px] placeholder-shown:pt-[14.5px] focus:border-monday-black transition-300"
                placeholder=""
              />
            </label>
            <label class="group relative">
              <div
                class="flex items-center pr-4 absolute transform -translate-y-1/2 top-1/2 left-6 border-r-[1.5px] border-monday-border"
              >
                <img
                  src="@/assets/images/icons/lock-grey.svg"
                  class="flex size-6 shrink-0"
                  alt="icon"
                />
              </div>
              <p
                class="placeholder font-medium text-monday-gray text-sm absolute -translate-y-1/2 left-[81px] top-[25px] group-has-[:placeholder-shown]:top-[36px] group-focus-within:top-[25px] transition-300"
              >
                Your password
              </p>
              <input
                id="passwordInput"
                type="password"
                class="appearance-none w-full h-[72px] font-semibold text-lg rounded-3xl border-[1.5px] border-monday-border pl-20 pr-16 pb-[14.5px] pt-[34.5px] placeholder-shown:pt-[14.5px] focus:border-monday-black transition-300 tracking-[0.3em]"
                placeholder=""
              />
              <button
                id="togglePassword"
                type="button"
                class="absolute transform -translate-y-1/2 top-1/2 right-6"
              >
                <img
                  src="@/assets/images/icons/eye-grey.svg"
                  class="flex size-6 shrink-0"
                  alt="icon"
                />
              </button>
            </label>
            <p class="font-medium text-sm text-monday-gray">
              Forget Password?
              <a href="#" class="font-semibold text-monday-blue hover:underline">Reset Password</a>
            </p>
          </div>
          <button type="submit" class="btn btn-primary w-full font-bold">Sign In</button>
        </div>
      </form>
    </div>
  </main>
</template>

<script>
export default {
  name: 'Login',
}
</script>
