<script>
  let { header, toolbar, results, footer } = $props();
</script>

{@render header()}

<main id="daftar-resep" class="page-wrap pt-5 pb-9 sm:pt-7 sm:pb-12 lg:pt-8">
  {@render toolbar()}

  <div class="mt-6 md:mt-8">
    {@render results()}
  </div>

  <footer class="mt-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center md:mt-7">
    {@render footer()}
  </footer>
</main>

