<script setup lang="ts">
import PageContainer from '@/components/PageContainer.vue'
import { useUserStore } from '@/stores/index'
import { ref } from 'vue'
import { userUpdateInfoServive } from '@/api/user'
import { ElMessage } from 'element-plus'
const {
  user: { id, username, nickname, email },
  getUser
} = useUserStore()
const formRef = ref()
const form = ref({
  id,
  username,
  nickname,
  email
})

const rules = ref({
  nickname: [
    { required: true, message: '请输入用户昵称', trigger: 'blur' },
    {
      pattern: /^\S{2,10}/,
      message: '昵称长度在2-10个非空字符',
      trigger: 'blur'
    }
  ],
  email: [
    { required: true, message: '请输入用户邮箱', trigger: 'blur' },
    {
      type: 'email',
      message: '请输入正确的邮箱格式',
      trigger: ['blur', 'change']
    }
  ]
})
const submitForm = async () => {
  await formRef.value.validate()
  const res = await userUpdateInfoServive(form.value)
  console.log(res)
  ElMessage({
    type: 'success',
    message: '修改成功',
    duration: 1000
  })
  getUser()
}
</script>
<template>
  <PageContainer title="基本资料">
    <template #default>
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="100px"
        style="width: 50%"
        size="large"
      >
        <el-form-item label="登录名称">
          <el-input class="my-input" v-model="form.username" disabled />
        </el-form-item>

        <el-form-item label="用户昵称" prop="nickname">
          <el-input class="my-input" v-model="form.nickname" />
        </el-form-item>

        <el-form-item label="用户邮箱" prop="email">
          <el-input class="my-input" v-model="form.email" />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="submitForm">提交修改</el-button>
        </el-form-item>
      </el-form>
    </template>
  </PageContainer>
</template>
<style lang="scss" scoped>
.my-input {
  :deep(.el-input__wrapper) {
    padding-left: 10px !important;
  }
}
</style>
