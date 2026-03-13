<script setup>
import { logout } from "@/services/accountService";
import { useAccountStore } from "@/stores/account";
import { useRouter } from "vue-router";

// 계정 스토어
const accountStore = useAccountStore();

// 라우터 객체
const router = useRouter();

// 로그아웃
const logoutAccout = async () => {
  const res = await logout();

  if (res.status === 200) {
    accountStore.setAccessToken("");
    accountStore.setLoggedIn(false);
    await router.push("/");
  }
};
</script>

<template>
  <header>
    <div class="navbar navbar-dark bg-dark text-white shadow-sm">
      <div class="container">
        <RouterLink to="/" class="navbar-brand">
          <strong>Gallery</strong>
        </RouterLink>
        <div class="menus d-flex gap-3">
          <template v-if="!accountStore.loggedIn">
            <RouterLink to="/login">로그인</RouterLink>
            <RouterLink to="/join">회원가입</RouterLink>
          </template>
          <template v-else>
            <a @click="logoutAccout()">로그아웃</a>
            <RouterLink to="/orders">주문 내역</RouterLink>
            <RouterLink to="/cart">장바구니</RouterLink>
          </template>
        </div>
      </div>
    </div>
  </header>
</template>

<style lang="scss">
header {
  .menus {
    a {
      cursor: pointer;
      color: #fff;
      text-decoration: none;
    }
  }
}
</style>
