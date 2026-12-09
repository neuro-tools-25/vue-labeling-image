import { computed } from 'vue';

const useSettingsInt = (isEng) => {
  const headerText = computed(() => {
    if (isEng.value) return 'Settings';

    return 'Настройки';
  });

  const settingsGrid = computed(() => {
    if (isEng.value) return 'Grid Settings';

    return 'Настройки сетки';
  });

  const settingsFormat = computed(() => {
    if (isEng.value) return 'Image markup format settings';

    return 'Настройка формата разметки изображений';
  });

  const settingsMinimalSizes = computed(() => {
    if (isEng.value) return 'Minimum size settings for labeled areas';

    return 'Настройки минимальных размеров для маркированных областей';
  });

  const settingsResizes = computed(() => {
    if (isEng.value) return 'Settings for stretching/moving labeled areas';

    return 'Настройки растягивания/перемещения маркированных областей';
  });

  const settingsShadow = computed(() => {
    if (isEng.value) return 'Enabling/disabling shadows for labeled areas';

    return 'Включение/отключение тени для маркированных областей';
  });

  const settingsResolutions = computed(() => {
    if (isEng.value) return 'Resolution settings for the document labeling unit';

    return 'Настройки разрешения для блока маркировки документов';
  });

  const themeText = computed(() => {
    if (isEng.value) return 'Choosing a theme';

    return 'Выбор темы';
  });

  const dashArrayText = computed(() => {
    if (isEng.value) return 'Line discontinuity settings for labeled areas';

    return 'Настройки прерывистости линий для маркированных областей';
  });

  const titleText = computed(() => {
    if (isEng.value) return 'Hint settings for labeled areas';

    return 'Настройки подсказок для маркированных областей';
  });

  return {
    headerText,
    settingsGrid,
    settingsResizes,
    settingsMinimalSizes,
    settingsShadow,
    settingsResolutions,
    themeText,
    titleText,
    dashArrayText,
    settingsFormat
  }
}

export default useSettingsInt;