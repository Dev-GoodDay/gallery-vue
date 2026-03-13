<script setup>
import { getOrders } from "@/services/orderService";
import { onMounted, reactive, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

// 반응형 상태
const state = reactive({
  // HTTP 인수
  args: {
    page: Number(route.query.page) || 0, // URL 쿼리에서 page 복원
    size: 5,
  },
  // 페이지네이션
  page: {
    index: 0,
    totalPages: 0,
    totalElements: 0,
  },
  orders: [],
});

// 목록 번호 추출
const getListNum = (idx) => {
  // 전체 데이터 수 - 인덱스 - 페이지당 데이터 수 * 페이지 인덱스
  return state.page.totalElements - idx - state.args.size * state.page.index;
};

// 데이터 로드
const load = async (pageIdx) => {
  // 매개변수(페이지 인덱스)가 있으면 args 객체 업데이트
  if (pageIdx !== undefined) {
    state.args.page = pageIdx;
    // 페이지 이동 시 URL 쿼리 갱신 -> 브라우저 히스토리에 저장
    router.push({ query: { ...route.query, page: pageIdx } });
  }

  // HTTP 인수 전달
  const res = await getOrders(state.args);

  if (res.status === 200) {
    // 응답 데이터의 구조가 바뀜
    state.orders = res.data.content;
    state.page.index = res.data.number;
    state.page.totalPages = res.data.totalPages;
    state.page.totalElements = res.data.totalElements;
  }
};

// 쿼리의 page 값이 바뀌면 다시 로드
watch(
  () => route.query.page,
  async (newPage) => {
    state.args.page = Number(newPage) || 0;
    await load(state.args.page);
  },
);

// 초기 로그
onMounted(async () => {
  load(state.args.page);
});
</script>

<template>
  <div class="orders">
    <div class="container">
      <table class="table table-bordered my-4">
        <thead>
          <tr>
            <th class="text-center">번호</th>
            <th>주문자명</th>
            <th>결제 수단</th>
            <th>결제 금액</th>
            <th>결제일시</th>
            <th>자세히 보기</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(o, idx) in state.orders" :key="o.id">
            <td class="text-center">{{ getListNum(idx) }}</td>
            <td>{{ o.name }}</td>
            <td>{{ o.payment === "card" ? "카드" : "무통장입금" }}</td>
            <td>{{ o.amount.toLocaleString() }}원</td>
            <td>{{ o.created }}</td>
            <td><RouterLink :to="`/orders/${o.id}`">자세히 보기</RouterLink></td>
          </tr>
        </tbody>
      </table>
      <div class="pagination d-flex justify-content-center pt-2">
        <div class="btn-group" role="group">
          <button class="btn py-2 px-3" v-for="(i, idx) in state.page.totalPages" :key="i" :class="[state.page.index === idx ? 'btn-primary' : 'btn-outline-secondary']" @click="load(idx)">{{ i }}</button>
        </div>
      </div>
    </div>
  </div>
</template>
