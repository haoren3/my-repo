<script setup lang="ts">
import pageContainer from '@/components/PageContainer.vue'
import { useUserStore } from '@/stores/index'
import { Plus, Upload } from '@element-plus/icons-vue'
import { userUpdateAvatorService } from '@/api/user'
import { ElMessage } from 'element-plus'
import { ref } from 'vue'
const userStore = useUserStore()
const imageUrl = ref(userStore.user.user_pic)
const uploadRef = ref()
const onSelectFile = (uploadFile: any) => {
  const reader = new FileReader()
  reader.onload = () => {
    imageUrl.value = reader.result as string
  }
  reader.onerror = () => {
    ElMessage.error('图片读取失败，请重新选择')
  }
  reader.readAsDataURL(uploadFile.raw)
}
const onUpdateAvatar = async () => {
  if (!imageUrl.value) {
    ElMessage({
      type: 'warning',
      message: '请选择头像',
      duration: 1000
    })
    return
  }
  const res = await userUpdateAvatorService(imageUrl.value)
  console.log(res)
  ElMessage({
    type: 'success',
    message: '头像更新成功',
    duration: 1000
  })
}
</script>
<template>
  <pageContainer title="更换头像">
    <template #default>
      <el-upload
        ref="uploadRef"
        :auto-upload="false"
        class="avatar-uploader"
        :show-file-list="false"
        :on-change="onSelectFile"
      >
        <img v-if="imageUrl" :src="imageUrl" class="avatar" />
        <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
      </el-upload>
      <br />
      <el-button
        type="primary"
        :icon="Plus"
        size="large"
        @click="uploadRef.$el.querySelector('input').click()"
        >选择图片</el-button
      >
      <el-button
        type="success"
        :icon="Upload"
        size="large"
        @click="onUpdateAvatar"
        >上传头像</el-button
      >
    </template>
  </pageContainer>
</template>
<style lang="scss" scoped>
.avatar-uploader {
  :deep() {
    .avatar {
      width: 278px;
      height: 278px;
      display: block;
    }
    .el-upload {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }
    .el-upload:hover {
      border-color: var(--el-color-primary);
    }
    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 278px;
      height: 278px;
      text-align: center;
    }
  }
}
</style>
