import { ref } from 'vue'
import { defineStore } from 'pinia'
import { userGetInfoService } from '@/api/user'

export const useUserStore = defineStore(
  'big-user',
  () => {
    const token = ref('')
    const setToken = (newToken: string) => {
      token.value = newToken
    }
    const removeToken = () => {
      if (token.value) {
        token.value = ''
      }
    }
    const user = ref<{
      email: string
      id: number
      nickname: string
      user_pic: string
      username: string
    }>({ email: '', id: 0, nickname: '', user_pic: '', username: '' })
    const getUser = async () => {
      const res = await userGetInfoService()
      console.log(res)
      user.value = res.data.data
    }
    const removeUser = () => {
      user.value = {
        email: '',
        id: 0,
        nickname: '',
        user_pic: '',
        username: ''
      }
    }
    return { token, setToken, user, getUser, removeToken, removeUser }
  },
  {
    persist: true
  }
)
