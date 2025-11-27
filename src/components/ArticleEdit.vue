<script setup lang="ts">
import type { DrawerProps } from 'element-plus'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import { ref, onUnmounted } from 'vue'
import ChannelSelect from '@/components/ChannelSelect.vue'
import {
  artPublishService,
  artGetDetailService,
  artUpdateService
} from '@/api/article'
import { baseUrl } from '@/utils/request'
import axios from 'axios'
const visibled = ref(false)
const imageUrl = ref('')
const editorRef = ref()
const direction = ref<DrawerProps['direction']>('rtl')
const defaultForm = ref({
  title: '',
  cate_id: '',
  content: '',
  cover_img: '',
  state: ''
})
const formModel: any = ref({
  title: '',
  cate_id: '',
  content: '',
  cover_img: '',
  state: ''
})
const emit = defineEmits(['success'])
const onSelectFile = (uploadFile: any) => {
  imageUrl.value = URL.createObjectURL(uploadFile.raw) //预览图片
  formModel.value.cover_img = uploadFile.raw as File
  console.log(imageUrl.value)
  console.log(formModel.value.cover_img)
}
async function imageUrlToFile(url: string, fileName: string) {
  try {
    // 第一步：使用axios获取网络图片数据
    // responseType: 'arraybuffer' ：这个配置对象指定响应数据应该被视为数组缓冲区。
    // 数组缓冲区是以原始二进制数据形式表示的二进制数据的通用、固定长度的缓冲区
    const response = await axios.get(url, { responseType: 'arraybuffer' })
    const imageData = response.data
    // 第二步：将图片数据转换为Blob对象
    const blob = new Blob([imageData], {
      type: response.headers['content-type']
    })
    // 第三步：创建一个新的File对象
    const file = new File([blob], fileName, { type: blob.type })
    return file
  } catch (error) {
    console.error('将图片转换为File对象时发生错误:', error)
    throw error
  }
}
const open = async (row: any) => {
  visibled.value = true
  if (row.id) {
    const res = await artGetDetailService(row.id)
    console.log(res.data)
    formModel.value = res.data.data
    imageUrl.value = baseUrl + formModel.value.cover_img
    // 第四步：将图片转换为File对象
    const file = await imageUrlToFile(imageUrl.value, formModel.value.cover_img)
    formModel.value.cover_img = file
    console.log(formModel.value)
  } else {
    formModel.value = { ...defaultForm.value }
    imageUrl.value = ''
    editorRef.value.setHTML('')
  }
}
const onPublish = async (state: string) => {
  formModel.value.state = state
  const fd = new FormData()
  for (const key in formModel.value) {
    fd.append(key, formModel.value[key])
  }
  if (formModel.value.id) {
    const res = await artUpdateService(fd)
    console.log(res)
    ElMessage({
      message: '编辑成功',
      type: 'success',
      duration: 1000
    })
    setTimeout(() => {
      visibled.value = false
      emit('success', 'edit')
    }, 1000)
  } else {
    const res = await artPublishService(fd)
    console.log(res)
    ElMessage({
      message: '发布成功',
      type: 'success',
      duration: 1000
    })
    setTimeout(() => {
      visibled.value = false
      emit('success', 'add')
    }, 1000)
  }
}
onUnmounted(() => {
  URL.revokeObjectURL(imageUrl.value)
})
defineExpose({
  open
})
</script>
<template>
  <el-drawer
    v-model="visibled"
    title="I am the title"
    :direction="direction"
    size="50%"
  >
    <el-form :model="formModel" ref="formRef" label-width="100px">
      <!-- 文章标题 -->
      <el-form-item label="文章标题" prop="title">
        <el-input
          v-model="formModel.title"
          placeholder="请输入标题"
          size="large"
          style="border: 1px solid #ccc; border-radius: 4px; height: 32px"
        />
      </el-form-item>

      <!-- 文章分类 -->
      <el-form-item label="文章分类" prop="cate_id">
        <ChannelSelect v-model="formModel.cate_id" width="100%" />
      </el-form-item>

      <!-- 文章封面 -->
      <el-form-item label="文章封面" prop="cover_img">
        <el-upload
          class="avatar-uploader"
          :show-file-list="false"
          :auto-upload="false"
          :on-change="onSelectFile"
        >
          <img v-if="imageUrl" :src="imageUrl" class="avatar" />
          <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
        </el-upload>
      </el-form-item>

      <!-- 文章内容 -->
      <el-form-item label="文章内容" prop="content">
        <div class="editor">
          <quill-editor
            ref="editorRef"
            theme="snow"
            v-model:content="formModel.content"
            contentType="html"
          >
          </quill-editor>
        </div>
      </el-form-item>

      <!-- 操作按钮 -->
      <el-form-item>
        <el-button @click="onPublish('已发布')" type="primary">发布</el-button>
        <el-button @click="onPublish('草稿')" type="info">草稿</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>
<style lang="scss" scoped>
.avatar-uploader {
  :deep() {
    .avatar {
      width: 178px;
      height: 178px;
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
      width: 178px;
      height: 178px;
      text-align: center;
    }
  }
}
.editor {
  width: 100%;
  :deep(.ql-editor) {
    min-height: 200px;
  }
}
</style>
