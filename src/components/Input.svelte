<script lang="ts">
  type InputType =
    | "text"
    | "email"
    | "tel"
    | "password"
    | "textarea"
    | "number"
    | "checkbox";

  // Props
  export let type: InputType = "text",
    label: string | null = null,
    incrementor: boolean = false,
    id: string | undefined = undefined,
    placeholder: string | undefined = undefined,
    style: string | undefined = undefined,
    maxlength: number | undefined = undefined,
    text: string = "",
    value: string | undefined = undefined,
    disabled: boolean = false,
    name: string | null = null,
    minimal: boolean = false,
    dataVault: any = "",
    onChange: ((e: Event) => void) | undefined = undefined,
    onInput: ((e: Event) => void) | undefined = undefined;
</script>

{#if label}
  <label class="label">
    {label}
    {#if type !== "textarea"}
      <input
        class={`input `}
        {maxlength}
        class:noincrementor={!incrementor}
        class:checkbox={type === "checkbox"}
        class:minimal
        {name}
        {type}
        {id}
        {placeholder}
        {style}
        on:input={onInput}
        on:change={onChange}
        {disabled}
        value={text}
        data-vault={dataVault}
      />
    {:else}
      <textarea
        class="input"
        {name}
        class:textarea={type === "textarea"}
        class:minimal
        {id}
        on:input={onInput}
        {placeholder}
        {value}
        {style}
      />
    {/if}
  </label>
{:else if !label}
  {#if type !== "textarea"}
    <input
      class={`input `}
      {maxlength}
      class:noincrementor={!incrementor}
      class:checkbox={type === "checkbox"}
      class:minimal
      {name}
      {type}
      {id}
      {placeholder}
      {style}
      on:input={onInput}
      on:change={onChange}
      {disabled}
      value={text}
      data-vault={dataVault}
    />
  {:else}
    <textarea
      class="input"
      {name}
      class:textarea={type === "textarea"}
      class:minimal
      {id}
      on:input={onInput}
      {placeholder}
      {value}
      {style}
    />
  {/if}
{/if}

<style lang="scss">
  @import "../styles/variables";

  .input {
    padding: 12px;
    outline: 1px solid $primary;
    border-radius: 4px;
    background: white;
    // width: 100%;
    // margin-right: 2rem;
    display: inline-block;
    border: 1px solid transparent;
    // width: calc(100% - 8rem);

    &::placeholder {
      color: #aaa;
    }
    &.checkbox {
      outline: none;
    }
  }
  .textarea {
    width: 80%;
    height: 4rem;
  }
  .minimal {
    outline: 1px solid #cccccc99;
  }
  .minimal.checkbox {
    outline: none;
  }
  input.checkbox {
    width: unset;
  }
  input.noincrementor::-webkit-outer-spin-button,
  input.noincrementor::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  input[type="number"].noincrementor {
    appearance: textfield;
    -moz-appearance: textfield;
  }
  .label {
    display: inline;
  }
</style>
