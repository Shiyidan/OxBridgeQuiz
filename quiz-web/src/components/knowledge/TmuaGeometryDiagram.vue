<!-- TMUA 数学1 几何讲义的对应关系、角度与测量图示。 -->
<template>
  <figure class="tmua-figure tmua-geometry">
    <figcaption>
      <h5>{{ diagram.title }}</h5>
    </figcaption>
    <svg
      viewBox="0 0 320 178"
      width="320"
      height="178"
      role="img"
      :aria-label="diagram.title"
      text-anchor="middle"
    >
      <title>{{ diagram.title }}</title>
      <g v-if="topic === '215001'">
        <path class="curve" d="M50 145L120 23 270 145Z" />
        <path class="distance" d="M120 23L157 145" />
        <text x="42" y="156">A</text>
        <text x="118" y="16">B</text>
        <text x="279" y="156">C</text>
        <text x="157" y="163">D</text>
      </g>
      <g v-else-if="topic === '215002'">
        <path class="curve" d="M38 51H279M38 126H279M93 157L188 14" />
        <path
          class="distance"
          d="M184.4 51A21 21 0 0 0 175 33.5M134.6 126A21 21 0 0 0 125 108.5M227 46L235 51 227 56M227 121L235 126 227 131"
        />
        <text x="196" y="40">α</text>
        <text x="146" y="114">α</text>
        <text x="71" y="115">180°−α</text>
      </g>
      <g v-else-if="topic === '215003'">
        <path class="curve" d="M85 30H278L235 142H42ZM85 30L235 142M42 142L278 30" />
        <path
          class="distance"
          d="M116 62l10 -13M191 118l10 -13M96 109l6 13M102 106l6 13M212 54l6 13M218 51l6 13"
        />
        <text x="78" y="24">A</text>
        <text x="286" y="24">B</text>
        <text x="242" y="157">C</text>
        <text x="34" y="157">D</text>
        <text x="161" y="74">O</text>
      </g>
      <g v-else-if="topic === '215004'">
        <circle class="comparison" cx="186" cy="82" r="62" />
        <path class="curve" d="M29 119H292M29 119L186 82" />
        <path class="distance" d="M136.25 119L186 82 235.75 119" />
        <text x="23" y="131">A</text>
        <text x="186" y="73">B</text>
        <text x="123" y="140">C₁</text>
        <text x="248" y="140">C₂</text>
      </g>
      <g v-else-if="topic === '215005'">
        <path class="curve" d="M120 24L47 145H273Z" />
        <path class="distance" d="M83.5 84.5H196.5M146 79l8 5.5 -8 5.5M146 139.5l8 5.5 -8 5.5" />
        <text x="118" y="17">A</text>
        <text x="39" y="158">B</text>
        <text x="280" y="158">C</text>
        <text x="71" y="85">D</text>
        <text x="209" y="85">E</text>
      </g>
      <g v-else-if="topic === '215006'">
        <circle class="point" cx="43" cy="41" r="4" />
        <circle class="point" cx="256" cy="103" r="4" />
        <path class="curve" d="M43 22V134H150M194 22V134H301" />
        <path class="distance" d="M74 134H136l-8 -4M136 134l-8 4M194 103H256l-8 -4M256 103l-8 4" />
        <path class="comparison" d="M136 134L43 41M225 134L194 103" />
        <text x="68" y="35">(0,3)</text>
        <text x="259" y="93">(2,1)</text>
        <text x="74" y="151">P</text>
        <text x="225" y="151">P</text>
      </g>
      <g v-else-if="topic === '215007'">
        <path class="curve" d="M47 39V134H275Z" />
        <path class="distance" d="M47 122H59V134" />
        <text x="34" y="91">5</text>
        <text x="160" y="155">12</text>
        <text x="167" y="77">13</text>
      </g>
      <g v-else-if="topic === '215008'">
        <circle class="curve" cx="160" cy="77" r="70" />
        <path class="shade" d="M104 119H216A70 70 0 0 1 104 119Z" />
        <path class="curve" d="M160 77L104 119H216Z" />
        <path class="distance" d="M160 77V119M160 109H170V119" />
        <text x="160" y="69">O</text>
        <text x="91" y="124">A</text>
        <text x="229" y="124">B</text>
        <text x="161" y="137">M</text>
        <text x="122" y="92">5</text>
        <text x="171" y="104">3</text>
      </g>
      <g v-else-if="topic === '215009'">
        <circle class="curve" cx="160" cy="86" r="70" />
        <path class="curve" d="M104 128L160 16 216 128M104 128L202 30 216 128M104 128H216" />
        <path class="distance" d="M104 128L160 156 216 128" />
        <text x="94" y="136">A</text>
        <text x="226" y="136">B</text>
        <text x="160" y="13">C</text>
        <text x="213" y="26">D</text>
        <text x="160" y="171">E</text>
      </g>
      <g v-else-if="topic === '215010'">
        <circle class="point" cx="160" cy="86" r="4" />
        <path class="curve" d="M72 130L248 42M72 130L129 24 248 42" />
        <path class="distance" d="M172 80l6 12 -12 6" />
        <path class="comparison" d="M124 14L196 158" />
        <text x="62" y="141">A</text>
        <text x="259" y="48">B</text>
        <text x="146" y="86">M</text>
        <text x="113" y="22">P</text>
      </g>
      <g v-else-if="topic === '215011'">
        <path class="curve" d="M50 145L93 57 164 145ZM93 57L204 22 275 110 164 145" />
        <path class="distance" d="M50 145H164M93 57L204 22" />
        <path class="comparison" d="M50 145L161 110 204 22M161 110H275" />
        <text x="40" y="155">A</text>
        <text x="83" y="49">B</text>
        <text x="166" y="162">C</text>
        <text x="151" y="105">D</text>
        <text x="211" y="16">E</text>
        <text x="287" y="112">F</text>
      </g>
      <g v-else-if="topic === '215012'">
        <path class="shade" d="M76 81H128V133H76ZM244 81H296V133H244Z" />
        <path
          class="curve"
          d="M24 29H128V133H24ZM24 81H128M76 29V133M192 29H296V133H192ZM192 81H296M244 29V133"
        />
        <text x="50" y="61">3</text>
        <text x="102" y="61">2</text>
        <text x="50" y="113">2</text>
        <text x="102" y="113">1</text>
        <text x="218" y="61">3</text>
        <text x="270" y="61">2</text>
        <text x="218" y="113">2</text>
        <text x="270" y="113">2</text>
        <text x="76" y="156">8</text>
        <text x="244" y="156">9</text>
      </g>
      <g v-else-if="topic === '215013'">
        <path class="curve" d="M57 120L178 50 239 155M178 50V14M174 21L178 14 182 21" />
        <path
          class="distance"
          d="M162.41 59L171.41 74.59 187 65.59M178 22A28 28 0 0 1 192 74.2M57 94A26 26 0 0 1 79.5 107"
        />
        <path class="comparison" d="M57 120V48M178 50V146" />
        <text x="47" y="132">A</text>
        <text x="191" y="48">B</text>
        <text x="250" y="161">C</text>
        <text x="163" y="18">N</text>
        <text x="57" y="42">N</text>
        <text x="83" y="92">060°</text>
        <text x="241" y="64">150°</text>
      </g>
      <g v-else-if="topic === '215014'">
        <circle class="point" cx="105" cy="137" r="4" />
        <path class="curve" d="M36 137H220L104 68ZM36 137L280 68 220 137" />
        <path class="distance" d="M36 137H220M36 68H294" />
        <path class="comparison" d="M104 68V137M280 68V137H220" />
        <text x="28" y="150">A</text>
        <text x="220" y="154">B</text>
        <text x="104" y="59">C</text>
        <text x="280" y="59">D</text>
        <text x="127" y="157">8</text>
        <text x="94" y="110">3</text>
        <text x="291" y="110">3</text>
        <text x="105" y="154">E</text>
      </g>
      <g v-else-if="topic === '215015'">
        <ellipse cx="160" cy="28" rx="46" ry="10" fill="none" stroke="currentColor" />
        <path
          class="curve"
          d="M114 28V80A46 10 0 0 0 206 80V28M63 80V139A97 21 0 0 0 257 139V80M63 80A97 21 0 0 0 257 80M63 80A97 21 0 0 1 114 61.5M206 61.5A97 21 0 0 1 257 80"
        />
        <path class="distance" d="M160 28H206M160 139H257" />
        <path class="comparison" d="M114 80A46 10 0 0 1 206 80M63 139A97 21 0 0 1 257 139" />
        <text x="181" y="14">r</text>
        <text x="213" y="154">R</text>
      </g>
      <g v-else-if="topic === '215016'">
        <path class="shade" d="M98 25A120 120 0 0 1 218 145Z" />
        <path class="curve" d="M98 145V25A120 120 0 0 1 218 145ZM98 132H111V145" />
        <path class="distance" d="M98 25L218 145" />
        <text x="85" y="157">O</text>
        <text x="88" y="22">A</text>
        <text x="230" y="151">B</text>
        <text x="86" y="84">r</text>
        <text x="159" y="163">r</text>
        <text x="197" y="51">s</text>
      </g>
      <g v-else-if="topic === '215017'">
        <path class="curve" d="M40 82V142H85ZM164 22V142H254Z" />
        <path class="distance" d="M40 133H49V142M164 133H173V142" />
        <text x="62" y="159">3</text>
        <text x="29" y="117">4</text>
        <text x="73" y="105">5</text>
        <text x="209" y="159">6</text>
        <text x="150" y="89">8</text>
        <text x="223" y="82">10</text>
      </g>
      <g v-else-if="topic === '215018'">
        <path class="curve" d="M78 145H238V25ZM226 145V133H238" />
        <path class="distance" d="M107 145A29 29 0 0 0 101.2 127.6M238 54A29 29 0 0 1 214.8 42.4" />
        <text x="65" y="155">A</text>
        <text x="249" y="156">B</text>
        <text x="247" y="21">C</text>
        <text x="158" y="163">4</text>
        <text x="250" y="92">3</text>
        <text x="147" y="76">5</text>
      </g>
      <g v-else-if="topic === '215019'">
        <path class="curve" d="M137 23L53 145H269Z" />
        <path
          class="distance"
          d="M95 84H203M146 79L154 84 146 89M146 140L154 145 146 150M95 84L137 23 203 84"
        />
        <text x="136" y="17">A</text>
        <text x="45" y="158">B</text>
        <text x="276" y="158">C</text>
        <text x="82" y="86">M</text>
        <text x="217" y="86">N</text>
      </g>
    </svg>
    <p class="result">{{ diagram.note }}</p>
  </figure>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import './tmuaAlgebraDiagram.scss'
const props = defineProps<{ topic?: string }>()
const diagrams: Record<string, { title: string; note: string }> = {
  '215001': {
    title: '同一顶点的两个小角',
    note: '已知 D 在 AC 上，只能确定两部分的角度之和。',
  },
  '215002': {
    title: '平行线上的同位角',
    note: '同位角相等，各自的邻补角也相等。',
  },
  '215003': {
    title: '两条对角线各自被平分',
    note: 'AO = OC，BO = OD。两条对角线不必等长。',
  },
  '215004': {
    title: '非夹角条件下的两种解',
    note: 'BC₁ 和 BC₂ 都是半径，AC₁ 与 AC₂ 不等。',
  },
  '215005': {
    title: '平行截线与对应顶点',
    note: '小三角形的 D、E 分别对应大三角形的 B、C。',
  },
  '215006': {
    title: '平移与旋转的先后次序',
    note: '实线表示向右平移 2 个单位。左图终点更高。',
  },
  '215007': {
    title: '三边与直角',
    note: '5² + 12² = 13²，直角与长为 13 的边相对。',
  },
  '215008': {
    title: '圆心到弦的垂线',
    note: '半径 5，圆心距 3，弦的两半各长 4。',
  },
  '215009': {
    title: '同一条弦的两侧',
    note: 'C、D 在同侧，E 在另一侧。两侧所对的弧合为一周。',
  },
  '215010': {
    title: '垂直平分线上的等距点',
    note: 'M 为中点，P 到 A、B 的距离相同。',
  },
  '215011': {
    title: '三棱柱的两底与侧棱',
    note: '两底各有三条棱，另有三条侧棱。',
  },
  '215012': {
    title: '不同高度，相同轮廓',
    note: '两图每行最大值都是 3、2，每列最大值也都是 3、2。',
  },
  '215013': {
    title: '同一出发点的两条射线',
    note: '由 B 看 A 是西南方向，由 B 看 C 是东南方向。',
  },
  '215014': {
    title: '等底等高的两个三角形',
    note: '两条高长度相等，垂足不必落在底边内部。',
  },
  '215015': {
    title: '上下圆柱的接合处',
    note: '上段的底面被遮住，下段的顶面只剩外围圆环。',
  },
  '215016': {
    title: '同一条弧，两种区域',
    note: '三角形 OAB 加上阴影弓形，恰好组成四分之一圆。',
  },
  '215017': {
    title: '长度翻倍，面积变为四倍',
    note: '两图的直角边分别为 3、4 和 6、8。',
  },
  '215018': {
    title: '斜边不变，对边和邻边互换',
    note: 'A 的对边是 BC，C 的对边是 AB。',
  },
  '215019': {
    title: '中点连线与底边同向',
    note: '沿 M 到 A 再到 N，第一段是 AM 的反向量。',
  },
}
// 讲义和图示沿用同一考纲编码，避免切换小节后保留前一节的图注。
const diagram = computed(() => diagrams[props.topic!]!)
</script>

<style scoped>
.tmua-geometry > svg {
  max-width: 338px;
}
.tmua-geometry > svg path.shade {
  fill: #d1e7e4;
}
</style>
