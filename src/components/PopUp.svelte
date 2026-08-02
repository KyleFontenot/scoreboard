
<script lang="ts">
import ClickOutside from "./ClickOutside.svelte"
	export let 
    show: boolean = false,
		style: string | null = null,
    trigger: 'hover' | 'click' = 'click',
    infoicon: boolean = false;

    function hidePanel(){
      show = false;
    }
    function showPanel(){
      show = true;
    }
</script>


{#if trigger === 'click'}
  <ClickOutside on:clickoutside={hidePanel}>
    <div on:click={() => {
        if ( trigger === 'click' ) {show = true}
      }} 
      on:keydown={() => {
        if ( trigger === 'click' ) {show = true}
      }} 
      class="popupwrapper">
    <slot />
    <div class="popup" class:show={show} style:style>
      <slot name="popup"/>
    </div>
    </div>
  </ClickOutside>
<!-- </button> -->
{:else if trigger === "hover"}
<button class="popupwrapper" 
  on:mouseenter={() => {
    if ( trigger === 'hover' ) {show = true}
  }}
  on:mouseleave={() => {
    if ( trigger === 'hover' ) {show = false}
  }}
  >
    <div on:click={() => {
        if ( trigger === 'click' ) {show = true}
      }} 
      on:keydown={() => {
        if ( trigger === 'click' ) {show = true}
      }} 
      class="popupwrapper">
      <slot />
    <div class="popup" class:show={show} style:style>
      <slot name="popup"/>
    </div>
  </div> 
  </button>
{/if}
<style lang="scss">
.popupwrapper{
  all: unset;
  position: relative;
  display:inline-block;
  vertical-align: middle;
  cursor: pointer;
}
	.popup {
		position: absolute;
		bottom: calc(100% + 0.4rem);
		left: 0;
		width: 15rem;
		transform: translate(-50%, 0);
		border: 1px solid #eee;
		background-color: white;
		padding: 10px 12px;
		border-radius: 6px;
		box-shadow: 0 3px 6px -2px #888;
		visibility: hidden;
		transition: opacity 0.15s;
		opacity: 0;
    z-index: -1;
    cursor:auto;
	}
	.show {
		visibility: visible;
		opacity: 1;
    display: block;
    z-index: 700;
	}
</style>
