<script>
  import BrandMark from '../molecules/BrandMark.svelte';
  import SearchForm from '../molecules/SearchForm.svelte';

  let { query = $bindable(''), onsearch } = $props();
</script>

<header class="bg-brand py-6 text-white sm:pt-6 sm:pb-9 lg:pb-10">
  <div class="page-wrap">
    <BrandMark />

    <div class="mt-6 flex flex-col gap-4 sm:mt-7 sm:flex-row sm:items-center sm:justify-between md:mt-8 md:gap-7">
      <h1 class="text-[clamp(1.85rem,4.2vw,3rem)] leading-[1.12] font-black tracking-[-0.045em]">
        Mau masak apa hari ini?
      </h1>
      <div class="w-full sm:w-[42%] sm:max-w-[28rem]">
        <SearchForm bind:value={query} {onsearch} />
      </div>
    </div>
  </div>
</header>

