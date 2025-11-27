import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'
const pinia = createPinia()
pinia.use(persist)

export default pinia

//import { useUserstore }from './modules/user'
//export { useUserStore }  相当于导出模块中的所有内容
export * from './modules/user'
