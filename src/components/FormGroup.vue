<template>
  <div
    class="form-group"
    :class="{ 'form-group_active': props.id === props.activeId }"
  >
    <ui-label>
      {{ nameArea }}
    </ui-label>
    <ui-input v-model="name" />

    <ui-row
      type="items"
      space-between
    >
      <div class="form-group__col">
        <ui-label>
          X
        </ui-label>

        <ui-input
          v-model.number="x"
          inputmode="numeric"
          pattern="[0-9]*"
          @keydown="onKeydown"
        />
      </div>
      <div class="form-group__col">
        <ui-label>
          Y
        </ui-label>

        <ui-input
          v-model.number="y"
          inputmode="numeric"
          pattern="[0-9]*"
          @keydown="onKeydown"
        />
      </div>
    </ui-row>

    <ui-row
      type="items"
      space-between
    >
      <div class="form-group__col">
        <ui-label>
          {{ widthArea }}
        </ui-label>

        <ui-input
          v-model.number="width"
          inputmode="numeric"
          pattern="[0-9]*"
          @keydown="onKeydown"
        />
      </div>
      <div class="form-group__col">
        <ui-label>
          {{ heightArea }}
        </ui-label>

        <ui-input
          v-model.number="height"
          inputmode="numeric"
          pattern="[0-9]*"
          @keydown="onKeydown"
        />
      </div>
    </ui-row>

    <ui-delete
      :is-eng="props.isEng"
      @click.stop="emits('deleteArea')"
    />

    <ui-checkbox v-model="isEdit">
      {{ editText }}
    </ui-checkbox>
  </div>
</template>

<script setup>
  import { computed, watchEffect } from 'vue';

  const emits = defineEmits({ deleteArea: 'delete-area' });
  const isEdit = defineModel('is-edit');

  const props = defineProps(['id', 'activeId', 'isEng']);

  const x = defineModel('x');
  const y = defineModel('y');
  const width = defineModel('width');
  const height = defineModel('height');
  const name = defineModel('name', { default: null });

  const onKeydown = (e) => {
    const allowedKey = [
      'ArrowLeft',
      'ArrowRight',
      'ArrowUp',
      'ArrowDown',
      'Backspace',
      'Delete'
    ];

    const isNumber = (x) => /^\d+$/.test(x);
    const notAllowedKey = (x) => !allowedKey.includes(x);

    if (!isNumber(e.key) && notAllowedKey(e.key)) e.preventDefault();
  }

  watchEffect(() => {
    if (x.value === '') x.value = 0;
    if (y.value === '') y.value = 0;
    if (width.value === '') width.value = 1;
    if (height.value === '') height.value = 1;
  });

  // Интернационализация
  const editText = computed(() => {
    if (props.isEng) return 'Edit';

    return 'Редактировать';
  });

  const nameArea = computed(() => {
    if (props.isEng) return 'Area name';

    return 'Название области';
  });

  const widthArea = computed(() => {
    if (props.isEng) return 'Width area';

    return 'Шарина области';
  });

  const heightArea = computed(() => {
    if (props.isEng) return 'Height area';

    return 'Высота области';
  });
</script>

<style lang="scss">
  @use '@/assets/_services.scss' as services;

  .form-group {
    padding: 15px;
    margin: 0 0 25px;
    border-radius: 5px;
    background: services.$formBg;
    border: services.$formBorder var(--mu-marking-rect-stroke, #777);
    position: relative;
    transition: background var(--mu-transition-property),
      border var(--mu-transition-property);

    &_active {
      background: services.$formActiveBg;
      border: services.$formActiveBorder var(--mu-marking-rect-active-stroke, #ab0808);
    }

    &__col {
      width: 100%;
      box-sizing: border-box;

      @media screen and (min-width: services.$tabletSmall) {
        width: calc(50% - 10px);
      }
    }
  }
</style>
