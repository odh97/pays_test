import axios from 'axios';

export const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL as string,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 응답 인터셉터 추가하기
request.interceptors.response.use(
  function (response) {
    // 응답 데이터가 있는 작업 수행
    // console.log('interceptor response', response);
    return response;
  },
  function (error) {
    // 응답 오류가 있는 작업 수행

    // 로그인 기능 구현시 401 에러 발생시 리프레쉬 토큰을 이용한 재요청 로직 추가
    console.log('response interceptor error', error);
    return Promise.reject(error);
  },
);
