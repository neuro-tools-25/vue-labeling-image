<template>
  <div class="format-markup">
    <template v-if="!props.isEng">
      <h3>Настройка формата для разметки изображений</h3>

      <p>
        Выше я писал, что для нормального отображения маркированной области она должна иметь следующие обязательные параметры: "x", "y", "width", "height". Данные параметры отображаются в процентах (значения от 0 до 100). В нейронках же как правило значения отображаются в относительных величинах, и значения там от 0 до 1. Всего есть три популярных формата разметки изображений, но вообще форматов разметки для изображений гораздо больше, и все их описать не получится. Проблема осложняется ещё и тем, что "backend" может потребовать данные в своём формате, и, что он потребует предугадать невозможно. К чему я пришёл? Смотрите, в HTML для построения маркированной области нужны координаты начальной точки (X, Y в процентах или пикселях) и ширина c высотой (тоже в процентах, или пикселях). Вот эти значения будут строиться как в HTML. А начиная с версии "0.7.0" я добавил в маркированную область параметр "bBox", в нём, я буду отображать координаты маркированных областей в виде удобном для нейросетей. Может возникнуть такая ситуация, при которой пользователь (кто размечает картинку), захочет увидеть как отображаются маркированные области в формате удобном для нейронок, к примеру он сотрудник <nii-def />, или ML-инженер. В таком случае имеет смысл отобразить "bBox". Данный параметр не является обязательным и будет автоматически расчитан, при маркировании изображения.
      </p>

      <p>
        Для того, чтобы отображать координаты маркированных областей в нужном формате, я ввёл в моём компоненте входной параметр "format". В него можно передавать как строковые значения, так и функцию, которая будет строить координаты маркированных областей так, как вам нужно. Начать наверное стоит с того, что ниже я опишу наиболее популярные форматы разметки изображений и расскажу, что нужно написать во входном параметре "format" для того, чтобы в параметре "bBox" отображались координаты в удобном для нейронок виде. Для всех форматов изображений я использую относительные значения. Это значения от 0 до 1. Левый верхний угол будет иметь координаты 0 0, правый нижний угол будет иметь координаты 1 1.
      </p>

      <ul>
        <li>
          <strong>COCO</strong> - универсальный формат разметки изображений, который используется в задачах компьютерного зрения для обнаружения объектов, сегментации, классификации и других операций с изображениями. Координаты рамок обычно хранятся в виде [x, y, width, height]. Для моего компонента это формат по умолчанию, вы можете ничего не писать во входном параметре "format", написать любое значение, которое не относится к другим форматам разметки изображений, применится именно он. По умолчанию что-то нужно выводить, а этот формат наиболее близок к тому, как строятся маркированные области в HTML. X и y — это координаты верхнего левого угла рамки относительно всего изображения. Width и height — это ширина и высота рамки. Если у вас вдруг возникнет задача переключаться между разными форматами разметки изображений, то я бы посоветовал написать "COCO" или "XYWH". Возможно написать эти значения в нижнем регистре, это ничего не сломает.
        </li>
  
        <li>
          <strong>Pascal VOC</strong> - это классический формат разметки для задач компьютерного зрения (в основном детекции объектов). Координаты ограничивающих рамок (bounding boxes) задаются в следующем виде - [Xmin, Ymin, Xmax, Ymax]. Xmin, Ymin - координаты верхней левой точки. Xmax, Ymax - координаты правой нижней точки. Для того, чтобы применить данный формат разметки, можно написать во входном параметре "format" одно из следующих значений - "xyxy", "pascalvoc", "pascal voc". Данные значения можно записывать как в большом, так и в нижнем регистре, мой компонент поймёт, что вы хотите. 
        </li>
  
        <li>
          <strong>YOLO</strong> - это формат разметки изображений предназначенный для обнаружения объектов на изображениях и видео в реальном времени (анализ изображения осуществляется за один проход). Координаты ограничивающих рамок (bounding boxes) задаются в следующем виде - [X_center, Y_center, width, height]. Для того, чтобы применить данный формат разметки, можно написать во входном параметре "format" одно из следующих значений - "cxcywh", "yolo". Данные значения можно записывать как в большом, так и в нижнем регистре, мой компонент поймёт, что вы хотите. 
        </li>
      </ul>

      <p>
        Изменение входного параметра "format" приведёт к тому, что произойдёт пересчёт маркированных областей. Параметр "bBox" для каждой маркированной области будет пересчитан по новой.
      </p>

      <p>
        Выше я описал наиболее популярные форматы разметки изображений, но возможна такая ситуация, при которой вам эти форматы не подойдут. "Backend" может потребовать маркированные области в своём формате. В таком случае во входной параметр "format" нужно передать функцию, которая вернёт нужное "backend-у" значение. В большинстве случаев вы будете возвращать массив состоящий из нужных координат. Реже, вам будет нужно вернуть объект. Но возможно вернуть, что угодно. Данная функция в качестве аргументов должна принимать 2 объекта.
      </p>

      <p>
        В первом объекте будут находиться следующие параметры - "x", "y", "width", "height". Все эти значения будут представлены в процентах (значения от 0 до 100). Если говорить честно, то я передаю туда всю маркированную область, но вам скорее всего понадобятся именно эти параметры.
      </p>

      <p>
        Во втором объекте лежат всевозможные размеры, он представлен следующими параметрами: "realWidthImage", "realHeightImage", "widthCanvas", "heightCanvas". Все эти параметры являются реактивными, обратиться к их значениям можно следующим способом: "realWidthImage.value", "realHeightImage.value", "widthCanvas.value", "heightCanvas.value"
      </p>

      <p>
        "RealWidthImage" и "realHeightImage" - это реальная ширина и высота картинки. Если к примеру мы загрузим картинку 4000px на 2000px, то в данных параметрах будут представлены эти значения, они не зависят от размера блока в котором лежит картинка, это именно реальные размеры.
      </p>

      <p>
        "WidthCanvas" и "heightCanvas" - это размеры блока в котором будет лежать картинка. К примеру, если мы загрузим картинку шириной в 4000px, а мой компонент лежит в блоке ширина которого 600px, то картинка масштабируется до 600px. "WidthCanvas" и "heightCanvas" покажут ширину и высоту масштабируемой картинки.
      </p>

      <p>
        Все эти параметры нужны для того, чтобы отобразить координаты маркированных областей в пикселях. В большинстве случаев, вам будет нужно рассчитать координаты относительно реальных размеров картинки, но правильно будет дать возможность построить координаты относительно блока в котором лежит картинка.
      </p>

      <p>
        Ниже я приведу не большой пример. Функция "format" будет осуществлять расчет координат маркировния изображений в формате "COCO", расчёт будет осуществляться относительно реальных размеров картинки. Она будет возвращать объект, в котором будут находиться следующие параметры: "coordinates", "width", "height", "widthCanvas", "heightCanvas".
      </p>

      <format-code />

      <p>
        В параметре "coordinates" будут находиться координаты маркированных областей в формате "COCO", они будут представлены в пикселях относительно реальных размеров картинки.
      </p>

      <p>
        В параметрах "width" и "height" будут находиться реальные размеры картинки в пикселях. Их имеет смысл отправить на сервер. "WidthCanvas" и "heightCanvas" это размеры масштабированной картинки. Если вы загрузите картинку шириной 4000px, а мой компонент будет лежать в блоке шириной в 600px, то она будет масштабирована до 600px. Скорее всего вы будете осуществлять расчёт координат маркированных областей относительно реальных размеров картики, но правильно будет предоставить возможность осуществлять расчёт координат относительно масштабированной картинки. Возможно вам это пригодится.
      </p>
    </template>

    <template v-if="props.isEng">
      <h3>Setting up the format for image labeling</h3>

      <p>
        Above, I wrote that for the labeled area to be displayed properly, it must have the following mandatory parameters: "x", "y", "width", "height". These parameters are displayed as percentages (values ranging from 0 to 100). In neural networks, however, the values are usually displayed in relative terms, and the values range from 0 to 1. There are three popular image annotation formats in total, but in general, there are many more image annotation formats, and it’s impossible to describe all of them. The problem is further complicated by the fact that the “backend” may require data in its own format, and it’s impossible to predict what it will require. What have I come to? Look, in HTML, to build a labeled area, you need the coordinates of the starting point (X, Y in percent or pixels) and the width and height (also in percent or pixels). These values will be built as in HTML. Starting with version "0.7.0", I added the "bBox" parameter to the labeled area, in it, I will display the coordinates of the labeled areas in a format convenient for neural networks. There may be a situation where the user (the one who is marking up the image) wants to see how the labeled areas are displayed in a format convenient for neural networks — for example, if they are an employee of <nii-def lang="eng" /> or an ML engineer. In this case, it makes sense to display "bBox". This parameter is not mandatory and will be automatically calculated when marking up the image.
      </p>

      <p>
        In order to display the coordinates of the labeled areas in the required format, I introduced an input parameter "format" in my component. You can pass both string values and a function that will construct the coordinates of the labeled areas in the way you need. Perhaps it’s worth starting with the fact that below I will describe the most popular image annotation formats and explain what needs to be written in the input parameter "format" so that the coordinates are displayed in a form convenient for neural networks in the "bBox" parameter. For all image formats, I use relative values. These are values from 0 to 1. The top-left corner will have coordinates 0 0, and the bottom-right corner will have coordinates 1 1.
      </p>

      <ul>
        <li>
          <strong>COCO</strong> is a universal image annotation format that is used in computer vision tasks for object detection, segmentation, classification, and other image operations. The box coordinates are usually stored in the form [x, y, width, height]. For my component, this is the default format, you can write nothing in the input parameter "format", or write any value that does not correspond to other image annotation formats — this one will be used. By default, something needs to be output, and this format is the closest to how labeled areas are constructed in HTML. X and y are the coordinates of the top-left corner of the frame relative to the entire image. Width and height are the width and height of the frame. If you ever need to switch between different image annotation formats, I would recommend using "COCO" or "XYWH". You can write these values in lowercase, it won't break anything.
        </li>
  
        <li>
          <strong>Pascal VOC</strong> is a classic markup format for computer vision tasks (mainly object detection). The coordinates of the bounding boxes are given as [Xmin, Ymin, Xmax, Ymax]. Xmin, Ymin are the coordinates of the upper-left point. Xmax, Ymax - coordinates of the lower right point. In order to apply this markup format, you can write one of the following values in the input parameter "format" - "xyxy", "pascalvoc", "pascal voc". These values can be written in either uppercase or lowercase, my component will understand what you want.
        </li>
  
        <li>
          <strong>YOLO</strong> is an image markup format designed to detect objects in images and videos in real time (image analysis is performed in one pass). The coordinates of the bounding boxes are set as [X_center, Y_center, width, height]. In order to apply this markup format, you can write one of the following values in the input parameter "format" - "cxcywh", "yolo". These values can be written in either uppercase or lowercase, my component will understand what you want.
        </li>
      </ul>

      <p>
        Changing the input parameter "format" will result in the labeled areas being recalculated. The "bBox" parameter for each labeled area will be recalculated anew.
      </p>

      <p>
        Above, I described the most popular image markup formats, but there may be a situation where these formats won’t suit you. The "backend" may require labeled areas in its own format. In this case, you need to pass a function to the "format" input parameter that will return the value needed by the "backend". In most cases, you will return an array consisting of the required coordinates. Less often, you will need to return an object. But you can return anything. This function must accept 2 objects as arguments.
      </p>

      <p>
        The first object will contain the following parameters: "x", "y", "width", "height". All these values will be represented as percentages (values from 0 to 100). To be honest, I'm passing the entire labeled area there, but you’ll most likely need these specific parameters.
      </p>

      <p>
        The second object contains various dimensions and is represented by the following parameters: "realWidthImage", "realHeightImage", "widthCanvas", "heightCanvas". All these parameters are reactive, you can access their values as follows: "realWidthImage.value", "realHeightImage.value", "widthCanvas.value", "heightCanvas.value".
      </p>

      <p>
        "RealWidthImage" and "realHeightImage" are the actual width and height of the image. For example, if we upload an image that is 4000px by 2000px, these parameters will display these values, they do not depend on the size of the block in which the image is located — these are the actual dimensions.
      </p>

      <p>
        "WidthCanvas" and "heightCanvas" are the dimensions of the block in which the image will be placed. For example, if we upload an image with a width of 4000px, and my component is placed in a block with a width of 600px, the image will be scaled to 600px. "WidthCanvas" and "heightCanvas" will show the width and height of the scaled image.
      </p>

      <p>
        All these parameters are needed to display the coordinates of the labeled areas in pixels. In most cases, you will need to calculate the coordinates relative to the actual dimensions of the image, but it would be correct to provide the option to build the coordinates relative to the block in which the image is located.
      </p>

      <p>
        Below, I will provide a small example. The "format" function will calculate the coordinates for labeling images in the "COCO" format relative to the actual dimensions of the image. It will return an object with the following parameters: "coordinates", "width", "height", "widthCanvas", "heightCanvas".
      </p>

      <format-code is-eng />

      <p>
        The "coordinates" parameter will contain the coordinates of the labeled areas in the "COCO" format, they will be presented in pixels relative to the actual dimensions of the image.
      </p>

      <p>
        The "width" and "height" parameters will contain the actual dimensions of the image in pixels. It makes sense to send them to the server. "WidthCanvas" and "heightCanvas" are the dimensions of the scaled image. If you upload an image with a width of 4000px, and my component is placed in a block with a width of 600px, it will be scaled down to 600px. Most likely, you will calculate the coordinates of the labeled areas relative to the actual dimensions of the image, but it would be correct to provide the option to calculate the coordinates relative to the scaled image. You might find this useful.
      </p>
    </template>
  </div>
</template>

<script setup>
  import FormatCode from '@/components/code/FormatCode.vue';

  const props = defineProps(['isEng', 'query']);
</script>

<style lang="scss"></style>
