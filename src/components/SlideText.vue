<template>
  <div class="slide-text">
    <div
      class="slide-text__title"
      @click="watchDesc"
    >
      <p>
        <span>
          <slot
            v-if="!isOpen"
            name="title-show"></slot>
          <slot
            v-if="isOpen"
            name="title-hide"></slot>
        </span>
      </p>
    </div>

    <div
      v-if="isOpen"
      class="slide-text__desc"
    >
      <slot></slot>
    </div>

    <div
      v-if="isOpen"
      class="slide-text__title"
      @click="watchDesc"
    >
      <p>
        <span>
          <slot name="title-hide"></slot>
        </span>
      </p>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';

  const isOpen = ref(false);

  const watchDesc = () => isOpen.value = !isOpen.value;
</script>

<style lang="scss">
  .slide-text {
    &__title {
      span {
        cursor: pointer;
        background: linear-gradient(to right, #000 0, #000 50%, transparent 50%, transparent 100%) repeat-x 0 100%;
        background-size: 7px 1px;
      }
    }

    &__desc {
      border: 1px solid #000;
      margin: 0 -10px 8px;
      padding: 5px 9px 0;
      border-radius: 5px;
    }
  }
</style>
