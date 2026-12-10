<template>
  <card-item
    url="src/components/examples/FormatExample.vue"
    :is-eng="props.isEng"
  >
    <template #desc>
      <template v-if="!props.isEng">
        <p>
          Основной проблемой при разработке компонента маркирования данных, является то, что нет какого-то одного конкретного формата разметки изображений. Ситуация осложняется ещё и тем, что "backend" может потребовать координаты маркированных областей в своем формате, который будет сильно отличаться от типовых форматов для нейронок. Как правило подобные решение создаются под какую-то конкретную нейросеть, мне же хотелось сделать, что-то универсальное, поэтому начиная с версии "0.7.0", я добавил к маркированным областям параметр "bBox". В данном параметре я храню координаты маркированных областей для нужного формата нейронки. Я добавил входной параметр "format", который отвечает за то, в каком формате будут храниться координаты маркированных областей в параметре "bBox". В него можно передать строковые значения, которые будут определять самые распространённые форматы для нейронок, а можно и функцию, которая будет возвращать нужные вам координаты.
        </p>

        <!-- <p>
          Для начала стоит рассказать какие существуют наиболее популярные форматы разметки изображений. Ниже я их опишу, и расскажу, что нжно написать во входном параметре "format", чтобы для параметра маркированной области "bBox" применились координаты удобные для этой нейронки. Для всех форматов изображений я использую относительные значения. Это значения от 0 до 1. Левый верхний угол будет иметь координаты 0 0, правый нижний угол будет иметь координаты 1 1.
        </p> -->

        <p>
          Это прежде всего пример, поэтому мне бы не хотелось перегружать его излишним текстом. Я бы посоветовал вам повыбирать значения из селекта ниже, и посмотреть как меняется параметр "bBox". Для того, чтобы его посмотреть нужно или нажать на кнопку "Показать маркированные области", или посмотреть его в "списке маркированных областей". Самое лучшее, это посмотреть код примера, для этого нажмите на "Ссылку на код примера" и перейдите по ней. Но между тем будет не правильно не рассказать про самые распространённые форматы нейронок, и про то, как задать свою функцию для построения нужных вам координат, если "backend" требует координаты нужные ему. Так-же стоит рассказать, про примеры функций строящих координаты маркированных областей.
        </p>

        <p>
          Самыми распространёнными координатами для нейронок являются: "COCO", "Pascal VOC" и "YOLO". В моём компоненте значения представлены в относительных величинах (значения от 0 до 1). Как я читал, в "COCO" и "Pascal VOC" значения координат представлены в пикселях относительно размера картикни. Меня же просили сделать в относительных величинах. Я передавал на "backend" значения координат и размеры картинки, видимо там это пересчитывалось. Если вам нужно отобразить координаты в данных форматах, или вы хотите про них почитать, нажмите на ссылку ниже. Если вам нужно сделать координаты в пикселях, то смотрите ниже, про функции строящие координаты маркированных областей.
        </p>

        <slide-text>
          <template #title-show>
            {{ showPopularCoord }}
          </template>

          <template #title-hide>
            {{ hidePopularCoord }}
          </template>

          <template #default>
            <p>
              <strong>COCO</strong> - универсальный формат разметки изображений, который используется в задачах компьютерного зрения для обнаружения объектов, сегментации, классификации и других операций с изображениями. Координаты рамок обычно хранятся в виде [x, y, width, height]. Для моего компонента это формат по умолчанию, вы можете ничего не писать во входном параметре "format", написать любое значение, которое не относится к другим форматам разметки изображений, применится именно он. По умолчанию что-то нужно выводить, а этот формат наиболее близок к тому, как строятся маркированные области в HTML. X и y — это координаты верхнего левого угла рамки относительно всего изображения. Width и height — это ширина и высота рамки. Если у вас вдруг возникнет задача переключаться между разными форматами разметки изображений, то я бы посоветовал написать "COCO" или "XYWH". Возможно написать эти значения в нижнем регистре, это ничего не сломает.
            </p>

            <p>
              <strong>Pascal VOC</strong> - это классический формат разметки для задач компьютерного зрения (в основном детекции объектов). Координаты ограничивающих рамок (bounding boxes) задаются в следующем виде - [Xmin, Ymin, Xmax, Ymax]. Xmin, Ymin - координаты верхней левой точки. Xmax, Ymax - координаты правой нижней точки. Для того, чтобы применить данный формат разметки, можно написать во входном параметре "format" одно из следующих значений - "xyxy", "pascalvoc", "pascal voc". Данные значения можно записывать как в большом, так и в нижнем регистре, мой компонент поймёт, что вы хотите. 
            </p>

            <p>
              <strong>YOLO</strong> - это формат разметки изображений предназначенный для обнаружения объектов на изображениях и видео в реальном времени (анализ изображения осуществляется за один проход). Координаты ограничивающих рамок (bounding boxes) задаются в следующем виде - [X_center, Y_center, width, height]. Для того, чтобы применить данный формат разметки, можно написать во входном параметре "format" одно из следующих значений - "cxcywh", "yolo". Данные значения можно записывать как в большом, так и в нижнем регистре, мой компонент поймёт, что вы хотите. 
            </p>
          </template>
        </slide-text>

        <p>
          Очень часто "backend" требует вернуть ему координаты в нужном ему формате. Для этого во входной параметр "format" нужно передать функцию, которая вернёт нужное backend-у значение. В большинстве случаев вы будете возвращать массив состоящий из нужных координат. Реже, вам будет нужно вернуть объект. Но возможно вернуть, что угодно, ниже в одном из значений селекта я буду возвращать строку. Данная функция в качестве аргументов должна принимать 2 объекта. В первом объекте будут находиться следующие параметры - x, y, width, height. Все эти значения будут представлены в процентах (значения от 0 до 100). Если говорить честно, то я передаю туда всю маркированную область, но вам скорее всего понадобятся именно эти параметры. Во втором объекте лежат всевозможные размеры, он представлен следующими параметрами: "realWidthImage", "realHeightImage", "widthCanvas", "heightCanvas". "RealWidthImage" и "realHeightImage" это реальная ширина и высота картинки. Если к примеру мы загрузим картинку 4000px на 2000px, то в данных параметрах будут представлены эти значения, они не зависят от размера блока в котором лежит картинка, это именно реальные размеры. "WidthCanvas" и "heightCanvas" это размеры блока в котором будет лежать картинка. К примеру, если мы загрузим картинку шириной в 4000px, а мой компонент лежит в блоке ширина которого 600px, то картинка масштабируется до 600px. "WidthCanvas" и "heightCanvas" покажут ширину и высоту масштабируемой картинки. Все эти параметры нужны для того, чтобы отобразить координаты маркированных областей в пикселях. В большинстве случаев, вам будет нужно рассчитать координаты относительно реальных размеров картинки, но правильно будет дать возможность построить координаты относительно блока в котором лежит картинка.
        </p>

        <p>
          Ниже я опишу примеры функций для построения ограничивающих рамок (Bounding Box). Конечно лучше посмотреть код, но если кому-то интересно почитать про примеры, нажмите на ссылку ниже.
        </p>

        <slide-text>
          <template #title-show>
            {{ showFuncConst }}
          </template>

          <template #title-hide>
            {{ hideFuncConst }}
          </template>

          <template #default>
            <p>
              <strong>Bounding box состоит из 4 точек (XY), построение идёт против часовой стрелки от верхней левой точки, к правой верхней точки</strong>. При выборе данного значения селекта, "bBox" будет представлять из себя массив, в котором будет лежать 4 объекта с параметрами "x", "y". Координаты будут представлены в относительных величинах (значения от 0 до 1). У меня была задача вернуть координаты в таком формате. Что это за нейронка я не знаю, но задача вполне реальная.
            </p>

            <p>
              <strong>Bounding box состоит из массива в котором находится начальная и конечная точка (координаты XY), каждая из которых находится в массиве</strong>. В этом примере координаты также представлены в относительных величинах (значения от 0 до 1). Это тоже реальный пример, такая задача у меня тоже была. Это очень похоже на формат "Pascal VOC", только каждая точка лежит в отдельном массиве.
            </p>

            <p>
              <strong>Bounding box будет представлять из себя объект (X1, Y1, X2, Y2)</strong>. В этом примере координаты также представлены в относительных величинах (значения от 0 до 1). У меня подобных задач не было, я сделал этот пример главным образом для того, чтобы показать, что так можно. В большинстве случаев вам придётся возвращать массив, но объект тоже можно вернуть.
            </p>

            <p>
              <strong>Bounding box будет представлять из себя строку</strong>. Этот пример нужен для того, чтобы показать, что так можно. В большинстве случаев вам буден нужно вернуть массив координат, но вернуть вы можете всё, что угодно. В данном примере я возвращаю значения в процентах, тут я ничего не преобразую.
            </p>

            <p>
              <strong>
                Bounding box содержит реальные размеры картинки (width, height) и координаты в формате COCO (координаты представлены в пикселях, расчёт идёт от реального размера картинки).
              </strong> Как я читал, в формате "COCO" ограничивающие рамки (bounding boxes) задаются в пикселях относительно реального размера картинки. У меня по умолчанию от представлен в относительных величинах (значения от 0 до 1), меня так проcили сделать. В этом примере я сделал "bBox" объектом, в котором лежит параметр "coordinates", он представляет из себя массив в формате "COCO", значения представлены в пикселях относительно реального размера картинки. Так-же в нём лежат параметры "width" и "height" в которых представлены реальные размеры картинки. Размеры "паспорта Бендера" это 750 на 422px.
            </p>

            <p>
              <strong>
                Bounding box содержит размеры блока в котором лежит картинка (width, height) и координаты в формате COCO (координаты представлены в пикселях, расчёт идёт от блока в котором лежит картинка).
              </strong> В этом примере я сделал "bBox" объектом, в котором лежит параметр "coordinates", он представляет из себя массив в формате "COCO", значения представлены в пикселях относительно размера блока в котором лежит картинка. Так-же в нём лежат параметры "width" и "height" в которых лежат размеры масштабированной картинки. Реальные размеры "паспорта Бендера", это 750 на 422px. Если картинка лежит в блоке шириной 610px, то она будет масштабирована до 610 на 343px. В вашем случае размеры будут зависеть от ширины блока в котором будет лежать картинка и они будут зависеть от разрешения вашего монитора. Это условный пример, я должен предоставить такую возможность, но в большинстве случаев размеры расчитываются от реального размера каринки.
            </p>

            <p>
              <strong>
                Bounding box содержит реальные размеры картинки (width, height) и координаты в формате Pascal VOC (координаты представлены в пикселях, расчёт идёт от реального размера картинки).
              </strong> В этом примере я сделал "bBox" объектом, в котором лежит параметр "coordinates", он представляет из себя массив в формате "Pascal VOC", значения представлены в пикселях относительно реального размера картинки. Так-же в нём лежат параметры "width" и "height" в которых представлены реальные размеры картинки. Размеры "паспорта Бендера" это 750 на 422px. Это условный пример, цель показать, что если потребуется, то так можно сделать.
            </p>

            <p>
              <strong>
                Bounding box содержит размеры блока в котором лежит картинка (width, height) и координаты в формате Pascal VOC (координаты представлены в пикселях, расчёт идёт от блока в котором лежит картинка).
              </strong> В этом примере я сделал "bBox" объектом, в котором лежит параметр "coordinates", он представляет из себя массив в формате "Pascal VOC", значения представлены в пикселях относительно размера блока в котором лежит картинка. Так-же в нём лежат параметры "width" и "height" в которых лежат размеры масштабированной картинки. Реальные размеры "паспорта Бендера", это 750 на 422px. Если картинка лежит в блоке шириной 610px, то она будет масштабирована до 610 на 343px. В вашем случае размеры будут зависеть от ширины блока в котором будет лежать картинка и они будут зависеть от разрешения вашего монитора. Это условный пример, я должен предоставить такую возможность, скорее всего вам это не понадобится.
            </p>
          </template>
        </slide-text>

        <p>
          Для этого примера мне вполне хватит трёх маркированных областей, я не разрешу создавать новые, трёх вполне хватит. Но я разрешу их изменять. Попробуйте поменять значение селекта ниже, попробуйте поизменять маркированные области, порастягивайте их, попереносите. Посмотрите как меняются координаты маркированных областей.
        </p>
      </template>

      <template v-if="props.isEng">
        <p>
          The main problem when developing a data labeling component is that there is no single specific image labeling format. The situation is further complicated by the fact that the "backend" may require the coordinates of the labeled areas in its own format, which will be significantly different from the standard formats for neural networks. As a rule, such solutions are created for a specific neural network, however, I wanted to make something universal, so starting with version "0.7.0", I added the "bBox" parameter to the labeled areas. In this parameter, I store the coordinates of the labeled areas for the required neural network format. I added an input parameter "format", which determines the format in which the coordinates of the labeled areas will be stored in the "bBox" parameter. You can pass string values to it, which will define the most common formats for neural networks, or you can pass a function that will return the coordinates you need.
        </p>

        <p>
          This is primarily an example, so I wouldn't want to overload it with excessive text. I would advise you to select values from the selector below and see how the "bBox" parameter changes. To view it, you either need to click the "Show labling areas" button or check it in the "List of labeling areas". The best thing is to look at the example code, to do this, click on the "Link to example code" and follow it. However, it would be wrong not to talk about the most common formats of neural networks, and about how to define your own function to generate the coordinates you need if the "backend" requires coordinates that suit it. It's also worth mentioning examples of functions that generate coordinates for marked areas.
        </p>

        <p>
          The most common coordinates for neural networks are: "COCO", "Pascal VOC", and "YOLO". In my component, the values are represented in relative terms (values from 0 to 1). As I read, in "COCO" and "Pascal VOC", the coordinate values are represented in pixels relative to the size of the image. I was asked to do it in relative terms. I passed the coordinate values and the image dimensions to the "backend", apparently, it was recalculated there. If you need to display coordinates in these formats, or if you want to learn more about them, click the link below. If you need to calculate coordinates in pixels, see below for functions that generate coordinates for labeled areas.
        </p>

        <slide-text>
          <template #title-show>
            {{ showPopularCoord }}
          </template>

          <template #title-hide>
            {{ hidePopularCoord }}
          </template>

          <template #default>
            <p>
              <strong>COCO</strong> is a universal image annotation format that is used in computer vision tasks for object detection, segmentation, classification, and other image operations. The box coordinates are usually stored in the form [x, y, width, height]. For my component, this is the default format, you can write nothing in the input parameter "format", or write any value that does not correspond to other image annotation formats - this one will be used. By default, something needs to be output, and this format is the closest to how labeled areas are constructed in HTML. X and y are the coordinates of the top-left corner of the frame relative to the entire image. Width and height are the width and height of the frame. If you ever need to switch between different image annotation formats, I would recommend using "COCO" or "XYWH". You can write these values in lowercase, it won't break anything.
            </p>

            <p>
              <strong>Pascal VOC</strong> is a classic markup format for computer vision tasks (mainly object detection). The coordinates of the bounding boxes are set as [Xmin, Ymin, Xmax, Ymax]. Xmin, Ymin are the coordinates of the upper-left point. Xmax, Ymax - coordinates of the lower right point. In order to apply this markup format, you can write one of the following values in the input parameter "format" - "xyxy", "pascalvoc", "pascal voc". These values can be written in either uppercase or lowercase; my component will understand what you want.
            </p>

            <p>
              <strong>YOLO</strong> is an image markup format designed to detect objects in images and videos in real time (image analysis is performed in one pass). The coordinates of the bounding boxes are set as [X_center, Y_center, width, height]. In order to apply this markup format, you can write one of the following values in the input parameter "format" - "cxcywh", "yolo". These values can be written in either uppercase or lowercase, my component will understand what you want.
            </p>
          </template>
        </slide-text>

        <p>
          Very often, the "backend" requires you to return coordinates in the format it needs. To do this, you need to pass a function to the input parameter "format" that will return the value the backend needs. In most cases, you will return an array consisting of the required coordinates. Less often, you will need to return an object. But it is possible to return anything, below, in one of the select values, I will return a string. This function must accept 2 objects as arguments. The first object will contain the following parameters: x, y, width, height. All these values will be presented as percentages (values from 0 to 100). To be honest, I'm passing the entire labeled area there, but you'll most likely need these specific parameters. The second object contains various dimensions and is represented by the following parameters: "realWidthImage", "realHeightImage", "widthCanvas", "heightCanvas". "RealWidthImage" and "realHeightImage" are the actual width and height of the image. If, for example, we upload an image that is 4000px by 2000px, then these values will be represented in the given parameters, they do not depend on the size of the block in which the image is placed — these are the actual dimensions. "WidthCanvas" and "heightCanvas" are the dimensions of the block in which the image will be placed. For example, if we upload an image with a width of 4000px, and my component is placed in a block whose width is 600px, then the image will be scaled to 600px. "WidthCanvas" and "heightCanvas" will show the width and height of the scalable image. All these parameters are needed to display the coordinates of the labeled areas in pixels. In most cases, you will need to calculate the coordinates relative to the actual dimensions of the image, but it would be correct to provide the option to build the coordinates relative to the block in which the image is located.
        </p>

        <p>
          Below, I will describe examples of functions for constructing bounding boxes. Of course, it's better to look at the code, but if someone is interested in reading about the examples, click on the link below.
        </p>

        <slide-text>
          <template #title-show>
            {{ showFuncConst }}
          </template>

          <template #title-hide>
            {{ hideFuncConst }}
          </template>

          <template #default>
            <p>
              <strong>The bounding box consists of 4 points (XY), it is constructed counterclockwise from the top-left point to the top-right point</strong>. When this selector value is selected, "bBox" will be an array containing 4 objects with the parameters "x", "y". The coordinates will be represented in relative values (values from 0 to 1). I had the task of returning the coordinates in this format. I don't know what kind of neural network this is, but the task is quite real.
            </p>

            <p>
              <strong>The bounding box consists of an array containing the starting and ending points (XY coordinates), each of which is itself an array</strong>. In this example, the coordinates are also presented in relative terms (values from 0 to 1). This is also a real example, I've had a similar task. It's very similar to the "Pascal VOC" format, only each point is in a separate array.
            </p>

            <p>
              <strong>The bounding box will be represented as an object (X1, Y1, X2, Y2)</strong>. In this example, the coordinates are also presented in relative terms (values from 0 to 1). I haven't had any similar tasks, I created this example mainly to show that it's possible. In most cases, you'll have to return an array, but you can also return an object.
            </p>

            <p>
              <strong>The bounding box will be a string</strong>. This example is needed to show that this is possible. In most cases, you will need to return an array of coordinates, but you can return anything. In this example, I'm returning values as percentages. I'm not converting anything here.
            </p>

            <p>
              <strong>
                The bounding box contains the actual dimensions of the image (width, height) and coordinates in COCO format (the coordinates are represented in pixels, and the calculation is based on the actual size of the image).
              </strong> As I read, in the "COCO" format, bounding boxes are set in pixels relative to the actual size of the image. By default, ot is represented in relative values (values from 0 to 1), I was asked to do so. In this example, I created a "bBox" object that contains the "coordinates" parameter, it is an array in the "COCO" format, with values represented in pixels relative to the actual size of the image. It also contains the "width" and "height" parameters, which represent the actual dimensions of the image. The dimensions of "Bender's passport" are 750 by 422 pixels.
            </p>

            <p>
              <strong>
                The bounding box contains the dimensions of the block in which the image is located (width, height) and the coordinates in COCO format (the coordinates are represented in pixels, the calculation is based on the block in which the image is located).
              </strong> In this example, I made "bBox" an object containing the "coordinates" parameter, it is an array in COCO format, with values represented in pixels relative to the size of the block in which the image lies. It also contains the "width" and "height" parameters, which hold the dimensions of the scaled image. The actual dimensions of the "Bender passport" are 750 by 422px. If the image is placed in a block with a width of 610px, it will be scaled to 610 by 343px. In your case, the dimensions will depend on the width of the block in which the image will be placed, and they will depend on the resolution of your monitor. This is a hypothetical example; I need to provide such an option, but in most cases, the dimensions are calculated based on the actual size of the cavity.
            </p>

            <p>
              <strong>
                The bounding box contains the actual dimensions of the image (width, height) and coordinates in Pascal VOC format (the coordinates are represented in pixels, and the calculation is based on the actual size of the image).
              </strong> In this example, I made "bBox" an object containing the "coordinates" parameter, it is an array in "Pascal VOC" format, with values represented in pixels relative to the actual size of the image. It also contains the "width" and "height" parameters, which represent the actual dimensions of the image. The dimensions of the “Bender passport” are 750 by 422px. This is a conditional example, the purpose is to show that if necessary, this can be done.
            </p>

            <p>
              <strong>
                The bounding box contains the dimensions of the block in which the image is located (width, height) and the coordinates in Pascal VOC format (the coordinates are represented in pixels, the calculation is based on the block in which the image is located).
              </strong> In this example, I created a "bBox" object that contains the "coordinates" parameter, it is an array in "Pascal VOC" format, with values represented in pixels relative to the size of the block in which the image is located. It also contains the "width" and "height" parameters, which hold the dimensions of the scaled image. The actual dimensions of the "Bender passport" are 750 by 422px. If the image is placed in a block with a width of 610px, it will be scaled to 610 by 343px. In your case, the dimensions will depend on the width of the block in which the image will be placed, and they will also depend on the resolution of your monitor. This is just a conditional example, I need to provide this option, but you probably won’t need it.
            </p>
          </template>
        </slide-text>

        <p>
          For this example, three labeled areas will be quite sufficient. I won't allow creating new ones — three will be enough. But I will allow them to be modified. Try changing the value of the selector below, try modifying the labeled areas, stretch them, move them around. See how the coordinates of the labeled areas change.
        </p>
      </template>
    </template>

    <template #markup>
      <labeling-image
        :image-src="imageSrc"
        v-model="areas"
        v-model:active-id="activeId"
        :is-markup="false"
        :format="formatIdComp"
      />

      <view-code
        :code="areas"
        :is-eng="props.isEng"
      />
    </template>

    <template #form>
      <div class="format-example-top">
        <h2>{{ headerText }}</h2>

        <ui-select
          v-model="formatId"
          :options="formatOptions"
        />
      </div>

      <h2>
        {{ header }}
      </h2>

      <form-area
        v-for="item in areas"
        :id="item.id"
        :key="item.id"
        :x="item.x"
        :y="item.y"
        :width="item.width"
        :height="item.height"
        :bBox="item.bBox"
        :name="item.name"
        :is-eng="props.isEng"
        is-b-box
        read-only
      />
    </template>
  </card-item>
</template>

<script setup>
  import { ref, computed } from 'vue';
  import useFormat from './useFormat.js';

  import LabelingImage from 'lib/index.es.js';
  //import LabelingImage from '@/components/labeling-image/index.js';

  import CardItem from '@/components/CardItem.vue';
  import FormArea from '@/components/FormArea.vue';
  import ViewCode from '@/components/ViewCode.vue';
  import SlideText from '@/components/SlideText.vue';

  import { imageStud } from '@/assets/image-stud.js';

  const imageSrc = ref(imageStud);
  const props = defineProps(['isEng']);
  const isEng = computed(() => props.isEng);

  const {
    formatId,
    formatOptions,
    formatIdComp
  } = useFormat(isEng);

  const headerText = computed(() => {
    if (props.isEng) return "Select the neural network format"

    return "Выберите формат нейронной сети";
  });

  const showPopularCoord = computed(() => {
    if (props.isEng) return "Provide the section about the most common image tagging formats.";

    return "Показать раздел про наиболее распространённые форматы маркирования изображений.";
  });

  const hidePopularCoord = computed(() => {
    if (props.isEng) return "Hide the section about the most common image tagging formats.";

    return "Скрыть раздел про наиболее распространённые форматы маркирования изображений.";
  });

  const showFuncConst = computed(() => {
    if (props.isEng) return "Show the section about the functions for constructing bounding boxes.";

    return "Показать раздел о функциях для построения ограничивающих рамок (Bounding Box).";
  });

  const hideFuncConst = computed(() => {
    if (props.isEng) return "Hide the section about the functions for constructing bounding boxes.";

    return "Скрыть раздел о функциях для построения ограничивающих рамок (Bounding Box).";
  });

  const activeId = ref(1794915080222);
  const areas = ref([
    {
      id: 1794915080222,
      name: 'Photo',
      x: 3.7704918032786887,
      y: 25.364431486880466,
      width: 28.36065573770492,
      height: 58.309037900874635,
      bBox: [
        0.03770491803278689,
        0.2536443148688047,
        0.2836065573770492,
        0.5830903790087464
      ]
    },
    {
      id: 1794915126318,
      name: 'Last name',
      x: 54.26229508196722,
      y: 11.661807580174926,
      width: 20,
      height: 6.1224489795918355,
      bBox: [
        0.5426229508196722,
        0.11661807580174927,
        0.2,
        0.06122448979591835
      ]
    },
    {
      id: 1794915179094,
      name: 'Series',
      x: 92.62295081967213,
      y: 22.740524781341108,
      width: 4.2622950819672125,
      height: 58.89212827988338,
      bBox: [
        0.9262295081967212,
        0.2274052478134111,
        0.04262295081967213,
        0.5889212827988338
      ]
    },
  ]);

  const header = computed(() => {
    if (props.isEng) return 'List of labeling areas:';

    return 'Список маркированных областей:';
  });
</script>

<style lang="scss" scoped>
  .format-example-top {
    margin: 0 0 15px;
  }
</style>
