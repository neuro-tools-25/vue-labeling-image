<template>
  <div class="changelog-page">
    <animation-lay is-page-nav>
      <div v-if="isRus">
        <h1>Журнал изменений</h1>

        <ui-full-page>
          <p>
            В данном журнале я буду фиксировать изменения начиная с версии "0.2.0" и выше.
          </p>

          <p>
            В версии "0.7.0" я добавил в маркированную область параметр "bBox", это сокращение от "Bounding Box", по русски это можно назвать "ограничивающая рамка". В данном параметре будут лежать координаты маркированной области в нужном формате для разных нейронок. Содержимое этого поля будет зависеть от входного параметра "format" моего компонента. Во входной параметр "format" можно передать как строковые значения, так и функцию, которая будет строить координаты маркированных областей. По умолчанию, мой компонент строит координаты в формате "COCO", но возможно построить координаты в формате "YOLO" и "Pascal VOC". В большинстве случаев, функции для построения маркированных областей нужны для отображения координат в пикселях относительно реальных размеров картинки.
          </p>

          <p>
            В версии "0.6.0", я добавил возможность стилизовать отдельные маркированные области. Отдельные маркированные области можно стилизовать как через CSS-классы, так и через атрибут "style". Скорее всего вы получите массив объектов, одно из свойств которого будет говорить распозана или нет конкретная маркированная область. Для стилизации через CSS-классы нужно будет преобразовать данное свойство в своство "muClass" с нужным вам CSS классом, или классами. Для стилизации через атрибут "style" нужно будет преобразовать данное свойство в своство "muStyle". В данное свойство нужно добавить CSS-переменные отвечающие за стилизацию маркированных областей. Посмотреть какие CSS-переменные за что отвечают можно <ui-link
              type="site"
              href="settings"
              title="Страница настроек"
              :query="query"
            >здесь</ui-link> (Прокрутите до блока "Стили для блока маркировки изображения").
          </p>

          <p>
            В версии "0.5.0", я добавил входные параметры (props) для стилизации моего компонента. Всё то, что раньше можно было стилизовать через CSS-переменные теперь возможно стилизовать через входные параметры. Также я сделал сброс активной области, при её удаление, до этого я делал сброс только при изменении картинки. Предыдущую маркированную область активной нужно делать руками. Это не сложно, а на разных проектах поведение активной области при её удалении может отличаться (сделать предыдущую маркированную облсть активной или ничего не делать).
          </p>

          <p>
            В версии "0.4.0" я добавил возможность делать прерывистые линии для маркированных областей, для активной области, и для области в момент маркирования документа.
          </p>

          <p>
            В версии "0.3.0" я добавил слот "html". Он предназначен для вставки в мой компонент html содержимого. Это нужно к примеру для вывода логотипа компании, каких-либо внешних ссылок.
          </p>

          <p>
            В версии "0.2.0" я добавил директиву "v-model:hovered-id". При наведении на маркированную область, через данную директиву я могу вывести её id.
          </p>
        </ui-full-page>
      </div>

      <div v-if="isEng">
        <h1>Changelog</h1>

        <ui-full-page>
          <p>
  I         In this log, I will record changes starting from version "0.2.0" and higher.
          </p>

          <p>
            In version "0.7.0", I added the "bBox" parameter to the labeled area. This parameter will contain the coordinates of the labeled area in the required format for different neural networks. The content of this field will depend on the input parameter "format" of my component. You can pass either string values or a function to the input parameter "format" that will generate the coordinates of the labeled areas. By default, my component generates coordinates in the "COCO" format, but it is possible to generate coordinates in the "YOLO" and "Pascal VOC" formats. In most cases, functions for constructing labeled areas are needed to display coordinates in pixels relative to the actual dimensions of the image.
          </p>

          <p>
            In version "0.6.0", I added the ability to style individual labeled areas. Individual labeled areas can be styled either via CSS classes or via the "style" attribute. Most likely, you will receive an array of objects, one of the properties of which will indicate whether a specific labeled area is recognized or not. To style via CSS classes, you will need to convert this property into the "muClass" property with the CSS class or classes you need. To style using the "style" attribute, you will need to convert this property into the "muStyle" property. You need to add CSS variables to this property that are responsible for styling the labeled areas. You can see which CSS variables are responsible for what by clicking <ui-link
              type="site"
              href="settings"
              title="Settings page"
              :query="query"
            >here</ui-link> (Scroll to the "Styles for the image labeling block" section).
          </p>

          <p>
            In version "0.5.0", I added input parameters (props) for styling my component. Everything that could previously be styled via CSS variables can now be styled through input parameters. I also implemented a reset of the active area when it is deleted, previously, I only reset it when the image was changed. The previous marked area needs to be made active manually. This is not difficult, but the behavior of the active area when it is deleted may differ across different projects (making the previous marked area active or doing nothing).
          </p>

          <p>
            In version "0.4.0", I added the ability to make broken lines for labeled areas, for the hotspot, and for the area at the time of labeling the document.
          </p>

          <p>
            In version "0.3.0" I added the "html" slot. It is designed to insert html content into my component. This is necessary, for example, to display the company's logo or any external links.
          </p>

          <p>
            In version "0.2.0" I added the "v-model:hovered-id" directive. When hovering over a marked area, I can use this directive to output its id.
          </p>
        </ui-full-page>
      </div>
    </animation-lay>
  </div>
</template>

<script setup>
  import { inject } from 'vue';
  import AnimationLay from '@/layouts/AnimationLay.vue';

  const {
    isRus,
    isEng,
    query
  } = inject('lang');

</script>

<style lang="scss" scoped></style>