import axios from 'axios'
import { useUserStore } from '@/stores/modules/user'
import { ElMessage } from 'element-plus'
import router from '@/router'
const baseUrl = 'https://big-event-vue-api-t.itheima.net'
const instance = axios.create({
  baseURL: baseUrl,
  timeout: 1000
  //   headers: { 'X-Custom-Header': 'foobar' }
})
// 添加请求拦截器
instance.interceptors.request.use(
  function (config) {
    // 在发送请求之前做些什么
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers.Authorization = userStore.token
    }
    return config
  },
  function (error) {
    // 对请求错误做些什么
    return Promise.reject(error)
  }
)

// 添加响应拦截器
instance.interceptors.response.use(
  function (response) {
    // 对响应数据做点什么
    if (response.data.code === 0) {
      return response
    }
    ElMessage.error(response.data.msg || '服务异常')
    return Promise.reject(response.data)
  },
  function (error) {
    if (error.response?.status === 401) {
      router.push('/login')
      ElMessage.error('登录过期，请重新登录')
      return Promise.reject(error)
    }
    // 对响应错误做点什么
    ElMessage.error(error.response.data.message || '服务异常')
    return Promise.reject(error)
  }
)
export default instance
export { baseUrl }
