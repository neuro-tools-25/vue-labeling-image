<template>
  <code-markup
    :is-header="false"
    :code="paramToCopy"
    v-bind="codeParam"
    :line-count="15"
  >
    <code-line>
      <mu-tag code="<template>" />
    </code-line>
    <code-line level-2>
      <mu-tag code="<labeling-image" />
    </code-line>
    <code-line level-3>
      <mu-attr code=":image-src=" />
      <mu-text code='"file"' />
    </code-line>
    <code-line level-3>
      <mu-attr code="v-model=" />
      <mu-text code='"areas"' />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-attr code=":format=" />
      <mu-text code='"format"' />
    </code-line>
    <code-line level-2>
      <mu-tag code="/>" />
    </code-line>
    <code-line>
      <mu-tag code="</template>" />
    </code-line>

    <code-line />

    <code-line>
      <mu-tag code="<script " />
      <mu-attr code="setup" />
      <mu-tag code=">" />
    </code-line>
    <code-line level-2>
      <mu-key-words code="import " />
      <mu-type code="{ ref } " />
      <mu-key-words code="from " />
      <mu-text code="'vue'" />
      <mu-type code=";" />
    </code-line>

    <code-line level-2 />

    <code-line level-2>
      <mu-key-words code="import " />
      <mu-type code="LabelingImage " />
      <mu-key-words code="from " />
      <mu-text code="'vue-labeling-image'" />
      <mu-type code=";" />
    </code-line>
    <code-line level-2>
      <mu-key-words code="import " />
      <mu-text code="'vue-labeling-image/lib/styles.css'" />
      <mu-type code=";" />
    </code-line>

    <code-line />

    <code-line level-2>
      <mu-key-words code="const " />
      <mu-variable code="file " />
      <mu-type code=" = " />
      <mu-key-words code="ref" />
      <mu-type code="(" />
      <mu-key-words code="null" />
      <mu-type code=")" />
      <mu-type code=";" />
    </code-line>
    <code-line level-2>
      <mu-key-words code="const " />
      <mu-variable code="areas " />
      <mu-type code=" = " />
      <mu-key-words code="ref" />
      <mu-type code="([])" />
      <mu-type code=";" />
    </code-line>

    <code-line />

    <code-line
      level-2
      new
    >
      <mu-key-words code="const " />
      <mu-variable code="format " />
      <mu-type code=" = ({" />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-type code="x," />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-type code="y," />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-type code="width," />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-type code="height," />
    </code-line>
    <code-line
      level-2
      new
    >
      <mu-type code="}, {" />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-type code="realWidthImage," />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-type code="realHeightImage," />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-type code="widthCanvas," />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-type code="heightCanvas," />
    </code-line>
    <code-line
      level-2
      new
    >
      <mu-type code=" }) => ({" />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-key code="coordinates" />
      <mu-type code=": [" />
    </code-line>
    <code-line
      level-4
      new
    >
      <mu-type code="(x / " />
      <mu-number code="100" />
      <mu-type code=")" />
      <mu-type code=" * realWidthImage." />
      <mu-key code="value" />
      <mu-type code=" + " />
      <mu-text code="'px'" />
      <mu-type code="," />
    </code-line>
    <code-line
      level-4
      new
    >
      <mu-type code="(y / " />
      <mu-number code="100" />
      <mu-type code=")" />
      <mu-type code=" * realHeightImage." />
      <mu-key code="value" />
      <mu-type code=" + " />
      <mu-text code="'px'" />
      <mu-type code="," />
    </code-line>
    <code-line
      level-4
      new
    >
      <mu-type code="(width / " />
      <mu-number code="100" />
      <mu-type code=")" />
      <mu-type code=" * realWidthImage." />
      <mu-key code="value" />
      <mu-type code=" + " />
      <mu-text code="'px'" />
      <mu-type code="," />
    </code-line>
    <code-line
      level-4
      new
    >
      <mu-type code="(height / " />
      <mu-number code="100" />
      <mu-type code=")" />
      <mu-type code=" * realHeightImage." />
      <mu-key code="value" />
      <mu-type code=" + " />
      <mu-text code="'px'" />
      <mu-type code="," />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-type code="]," />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-key code="width" />
      <mu-type code=": realWidthImage." />
      <mu-key code="value" />
      <mu-type code=" + " />
      <mu-text code="'px'" />
      <mu-type code="," />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-key code="height" />
      <mu-type code=": realHeightImage." />
      <mu-key code="value" />
      <mu-type code=" + " />
      <mu-text code="'px'" />
      <mu-type code="," />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-key code="widthCanvas" />
      <mu-type code=": widthCanvas." />
      <mu-key code="value" />
      <mu-type code=" + " />
      <mu-text code="'px'" />
      <mu-type code="," />
    </code-line>
    <code-line
      level-3
      new
    >
      <mu-key code="heightCanvas" />
      <mu-type code=": heightCanvas." />
      <mu-key code="value" />
      <mu-type code=" + " />
      <mu-text code="'px'" />
      <mu-type code="," />
    </code-line>
    <code-line
      level-2
      new
    >
      <mu-type code="});" />
    </code-line>
    <code-line>
      <mu-tag code="</script>" />
    </code-line>
  </code-markup>
</template>

<script setup>
  import useLang from '@/components/code/uselang.js';

  const props = defineProps({
    isEng: {
      type: Boolean,
      default: false
    }
  });

  const paramToCopy = `<template>
  <labeling-image
    :image-src="file"
    v-model="areas"
    :format="format"
  />
</template>

${'<script setup>'}
  import { ref } from 'vue';
 
  import LabelingImage from 'vue-labeling-image';
  import 'vue-labeling-image/lib/styles.css';

  const file = ref(null);
  const areas = ref([]);

  const format = ({
    x,
    y,
    width,
    height,
  }, {
    realWidthImage,
    realHeightImage,
    widthCanvas,
    heightCanvas,
  }) => ({
    coordinates: [
      (x / 100) * realWidthImage.value + 'px',
      (y / 100) * realHeightImage.value + 'px',
      (width / 100) * realWidthImage.value + 'px',
      (height / 100) * realHeightImage.value + 'px',
    ],
    width: realWidthImage.value + 'px',
    height: realHeightImage.value + 'px',
    widthCanvas: widthCanvas.value + 'px',
    heightCanvas: heightCanvas.value + 'px',
  });
${'</'}script>`;

  const codeParam = useLang(props);
</script>