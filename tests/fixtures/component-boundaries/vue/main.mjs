// 组件边界回归的独立消费夹具（普通 Vue 包）：只从已安装的 @vunojs-ui/vue 引入，不读开发源码。
import { createApp, h, nextTick, ref } from "vue";
import { HnInputNumber, HnNotification, HnSwiper, HnYearMonthPicker } from "@vunojs-ui/vue";
import "@vunojs-ui/vue/style.css";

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

createApp({
  setup() {
    return () =>
      h("main", { class: "hx-root", id: "boundary-root" }, [
        h("section", { id: "case-input-number" }, [
          h(HnInputNumber, {
            label: "数量",
            modelValue: amount.value,
            min: amountMin.value,
            max: amountMax.value,
            step: amountStep.value,
            disabled: amountDisabled.value,
            "onUpdate:modelValue": onAmount,
            onValidity: (value) => amountValidity.push(value),
          }),
        ]),
        h("section", { id: "case-notification" }, [
          notificationsVisible.value
            ? h(HnNotification, { items: notices.value, onClose: onNoticeClose })
            : null,
        ]),
        h("section", { id: "case-year-month" }, [
          h(HnYearMonthPicker, {
            modelValue: yearMonth.value,
            min: yearMin.value,
            max: yearMax.value,
            disabled: yearDisabled.value,
            "onUpdate:modelValue": onYear,
          }),
        ]),
        h("section", { id: "case-swiper" }, [
          h(HnSwiper, {
            items: swiperItems.value,
            modelValue: swiperIndex.value,
            loop: swiperLoop.value,
            interval: swiperInterval.value,
            "onUpdate:modelValue": onSwiper,
          }),
        ]),
      ]);
  },
}).mount("#app");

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
