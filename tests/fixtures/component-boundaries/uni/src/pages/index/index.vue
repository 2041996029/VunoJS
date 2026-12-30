<template>
  <view class="hx-root" id="boundary-root">
    <view id="case-input-number">
      <HnInputNumber
        label="数量"
        :modelValue="amount"
        :min="amountMin"
        :max="amountMax"
        :step="amountStep"
        :disabled="amountDisabled"
        @update:modelValue="onAmount"
        @validity="onValidity"
      />
    </view>
    <view id="case-notification">
      <HnNotification v-if="notificationsVisible" :items="notices" @close="onNoticeClose" />
    </view>
    <view id="case-year-month">
      <HnYearMonthPicker
        :modelValue="yearMonth"
        :min="yearMin"
        :max="yearMax"
        :disabled="yearDisabled"
        @update:modelValue="onYear"
      />
    </view>
    <view id="case-swiper">
      <HnSwiper
        :items="swiperItems"
        :modelValue="swiperIndex"
        :loop="swiperLoop"
        :interval="swiperInterval"
        @update:modelValue="onSwiper"
      />
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue";
import HnInputNumber from "@vunojs-ui/uni/HnInputNumber.vue";
import HnNotification from "@vunojs-ui/uni/HnNotification.vue";
import HnYearMonthPicker from "@vunojs-ui/uni/HnYearMonthPicker.vue";
import HnSwiper from "@vunojs-ui/uni/HnSwiper.vue";

const amount = ref(0);
const amountEvents = [];
const amountValidity = [];
const amountDisabled = ref(false);
const amountMin = ref(undefined);
const amountMax = ref(undefined);
const amountStep = ref(undefined);

const notices = ref([]);
const noticeEvents = [];
const noticeAutoRemove = ref(true);
const notificationsVisible = ref(true);
let noticeAt = 0;

const yearMonth = ref("2028-02");
const yearEvents = [];
const yearMin = ref("2027-08");
const yearMax = ref("2029-09");
const yearDisabled = ref(false);

const swiperIndex = ref(0);
const swiperItems = ref(["甲", "乙", "丙"]);
const swiperLoop = ref(true);
const swiperInterval = ref(0);
const swiperEvents = [];

function onAmount(value) {
  amountEvents.push(value);
  amount.value = value;
}
function onValidity(valid) {
  amountValidity.push(valid);
}
function onNoticeClose(key) {
  noticeEvents.push({ key, at: Math.round(performance.now() - noticeAt) });
  if (noticeAutoRemove.value)
    notices.value = notices.value.filter((item) => item.key !== key);
}
function onYear(value) {
  yearEvents.push(value);
  yearMonth.value = value;
}
function onSwiper(value) {
  swiperEvents.push(value);
  swiperIndex.value = value;
}

onMounted(() => {
  window.audit = {
    amount,
    amountEvents,
    amountValidity,
    amountDisabled,
    amountMin,
    amountMax,
    amountStep,
    notices,
    noticeEvents,
    noticeAutoRemove,
    notificationsVisible,
    markNoticeStart: () => {
      noticeAt = performance.now();
    },
    yearMonth,
    yearEvents,
    yearMin,
    yearMax,
    yearDisabled,
    swiperIndex,
    swiperItems,
    swiperLoop,
    swiperInterval,
    swiperEvents,
    nextTick,
  };
});
</script>
