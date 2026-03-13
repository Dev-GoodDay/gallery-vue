<script setup>
import { useRoute } from "vue-router";
import TheFooter from "./components/TheFooter.vue";
import TheHeader from "./components/TheHeader.vue";
import { useAccountStore } from "./stores/account";
import { onMounted, watch } from "vue";
import { check } from "./services/accountService";

// 계정 스토어
const accountStore = useAccountStore();

// 라우트 객체
const route = useRoute();

// 로그인 여부 확인
const checkAccount = async () => {
  const res = await check();

  if (res.status === 200) {
    accountStore.setChecked(true);
    accountStore.setLoggedIn(res.data === true);
  } else {
    accountStore.setChecked(false);
  }
};

// 커스텀 생성 훅
onMounted(async () => {
  await checkAccount();
});

// 라우트 경로가 바뀔 때마다 로그인 여부를 확인
watch(
  () => route.path,
  () => {
    checkAccount();
  },
);
</script>

<template>
  <!-- 로그인 체크 여부 확인 후 출력 -->
  <template v-if="accountStore.checked">
    <TheHeader />
    <!-- 라우터 뷰 -->
    <RouterView />
    <TheFooter />
  </template>
</template>
