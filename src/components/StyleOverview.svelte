<script>
	import settings from '../settings';
	import Flex from '$components/Flex.svelte';
	import Button from '$components/Button.svelte';
	import Card from '$components/Card.svelte';
	import Hr from '$components/Hr.svelte';

	import Img from '@zerodevx/svelte-img';
	import { FxParallax as ParrallaxImg } from '@zerodevx/svelte-img';

	import houseimage from '$images/house.jpg';
</script>

<main >
  <h1>
    Current Metadata
  </h1>
  <p>Change these settings in <code>/src/settings</code></p>
  <Flex gap="1rem" style="border: 1px solid #ddd;padding: 1rem;">
    {#each Object.entries(settings.SEO) as meta}
      <p>
        <span class="descriptor" style="color: #bbb;">{meta[0]}</span> :
        <code>{meta[1]}</code>
      </p>
    {/each}
  </Flex>

  <hr/>
<h1>Components</h1>

<hr/>
<h2>Headers</h2>
  <h1>Header 1</h1>
  <h2>Header 2</h2>
  <h3>Header 3</h3>
  <h4>Header 4</h4>
  <h5>Header 5</h5>
  <p>This is a paragraph</p>
  <a href="/about">Example Link</a>

<hr/>

	<Hr />
	<Button type="button" color="secondary" text="Hello" />
	<Button type="button" color="primary" text="Hello" />
	<Button type="button" color="grey" text="Hello" />

	<Card >
		<p>
			Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam molestias reprehenderit
			recusandae velit iusto quos est neque! Temporibus beatae sunt sapiente commodi aspernatur,
			modi cumque repudiandae molestiae ut aliquam tempore?
		</p>
	</Card>
	<ParrallaxImg factor={0.3} src={houseimage} alt="A house" />
	<!-- <Img src={houseimage} alt="A house" /> -->
</main>

<style>
  main {
    width: 100%;
    max-width: 80rem;
  }
  .descriptor {
    color: #bbb;
  }
</style>