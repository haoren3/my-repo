<script setup lang="ts">
import { ref, reactive } from 'vue'
import { User, Lock } from '@element-plus/icons-vue'
import { userRegisterService, userLoginServie } from '@/api/user'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/index'
import { useRouter } from 'vue-router'
const router = useRouter()
const isRegister = ref(false)
const form = ref()
const userStore = useUserStore()
const formModel = ref({
  username: '',
  password: '',
  repassword: ''
})
//  整个表单的校验规则
//  1.非空校验 required:true  message 消息提示，trigger触发校验的时机blur  change
//  2.长度校验 min:xx，max:xx
//  3.正则校验 pattern:正则规则   \S 非空字符
//  validator: (rule, value, callback)
//   (1) rule 当前校验规则相关的信息
//   (2) value 所校验的表单元素目前的表单值
//   (3) callback 无论成功还是失败，都需要 callback 回调
//       callback () 校验成功
//       callback (new Error (错误信息)) 校验失败
const rules = reactive({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    {
      min: 6,
      max: 10,
      message: '用户名长度必须在 6 到 10 位之间',
      trigger: 'blur'
    }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z0-9]{6,10}$/,
      message: '密码只能包含字母和数字，长度必须在 6 到 10 位之间',
      trigger: 'blur'
    }
  ],
  repassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    {
      validator: (rule: any, value: any, callback: any) => {
        if (value !== formModel.value.password) {
          callback(new Error('两次输入密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
})
const registry = async () => {
  await form.value.validate()
  const res = await userRegisterService(
    formModel.value.username,
    formModel.value.password,
    formModel.value.repassword
  )
  ElMessage({
    message: '注册成功',
    type: 'success',
    duration: 1000
  })
  // 注册成功后，跳转到登录页面
  setTimeout(() => {
    isRegister.value = false
    form.value.resetFields()
  }, 1000)
  console.log(res)
}
const login = async () => {
  await form.value.validate()
  const res = await userLoginServie(
    formModel.value.username,
    formModel.value.password
  )
  console.log(res)
  userStore.setToken(res.data.token)
  ElMessage({
    message: '登录成功',
    type: 'success',
    duration: 1000
  })
  setTimeout(() => {
    router.push('/')
  }, 1000)
}
</script>
<template>
  <!-- el-row表示一行，一行分成24列，el-col表示一列，span表示占用的列数，offset表示偏移的列数 -->
  <!-- 
     1.结构相关
    （1）:span="12" 代表在一行中，占 12 份（50%）
    （2）:span="6" 表示在一行中，占 6 份（25%）
    （3）:offset="3" 代表在一行中，左侧 margin 份数
         el-form 整个表单组件
         el-form-item 表单的一行 （1 个表单域）
         el-input 表单元素（输入框）
     2.校验相关
    （1）el-form => :model="ruleForm" 绑定的整个 form 的数据对象 {xxx, xxx, xxx}
    （2）el-form => :rules="rules" 绑定的整个 rules 规则对象 { xxx, xxx, xxx }
    （3）表单元素 => v-model="ruleForm.xxx" 给表单元素，绑定 form 的子属性
    （4）prop 配置生效的是哪个校验规则（和 rules 中的字段要对应） 
    -->
  <el-row class="login-page">
    <el-col :span="12" class="bg"></el-col>
    <el-col :span="6" :offset="3" class="form">
      <!-- 注册 -->
      <el-form
        :model="formModel"
        :rules="rules"
        ref="form"
        size="large"
        autocomplete="off"
        v-if="isRegister"
      >
        <el-form-item>
          <h1>注册</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input
            :prefix-icon="User"
            placeholder="请输入用户名"
            v-model="formModel.username"
          ></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            :prefix-icon="Lock"
            type="password"
            placeholder="请输入密码"
            v-model="formModel.password"
          ></el-input>
        </el-form-item>
        <el-form-item prop="repassword">
          <el-input
            :prefix-icon="Lock"
            type="password"
            placeholder="请输入再次密码"
            v-model="formModel.repassword"
          ></el-input>
        </el-form-item>
        <el-form-item>
          <el-button
            @click="registry"
            class="button"
            type="primary"
            auto-insert-space
          >
            注册
          </el-button>
        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" :underline="false" @click="isRegister = false">
            ← 返回
          </el-link>
        </el-form-item>
      </el-form>
      <!-- 登录 -->

      <el-form
        :model="formModel"
        ref="form"
        size="large"
        autocomplete="off"
        :rules="rules"
        v-else
      >
        <el-form-item>
          <h1>登录</h1>
        </el-form-item>

        <el-form-item prop="username">
          <el-input
            v-model="formModel.username"
            :prefix-icon="User"
            placeholder="请输入用户名"
          ></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="formModel.password"
            name="password"
            :prefix-icon="Lock"
            type="password"
            placeholder="请输入密码"
          ></el-input>
        </el-form-item>
        <el-form-item class="flex">
          <div class="flex">
            <el-checkbox>记住我</el-checkbox>
            <el-link type="primary" :underline="false">忘记密码？</el-link>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button
            @click="login"
            class="button"
            type="primary"
            auto-insert-space
            >登录</el-button
          >
        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" :underline="false" @click="isRegister = true">
            注册 →
          </el-link>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</template>

<style lang="scss" scoped>
.login-page {
  height: 100vh;
  background-color: #fff;
  .bg {
    background:
      url('@/assets/logo2.png') no-repeat 60% center / 240px auto,
      url('@/assets/login_bg.jpg') no-repeat center / cover;
    border-radius: 0 20px 20px 0;
  }
  .form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    user-select: none;
    .title {
      margin: 0 auto;
    }
    .button {
      width: 100%;
    }
    .flex {
      width: 100%;
      display: flex;
      justify-content: space-between;
    }
  }
}
</style>
