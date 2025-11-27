<script lang="ts" setup>
import { ref } from 'vue'
import { artAddChannelsService, artEditChannelsService } from '@/api/article'
import { ElMessage } from 'element-plus'
const dialogVisible = ref(false)
const formRef = ref()
const formModel = ref({
  id: -1,
  cate_name: '',
  cate_alias: ''
})
const rules = {
  cate_name: [
    { required: true, message: '请输入分类名称', trigger: 'blur' },
    {
      pattern: /^\S{1,10}$/,
      message: '分类名必须是1-10个非空格字符',
      trigger: 'blur'
    }
  ],
  cate_alias: [
    { required: true, message: '请输入分类别名', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z0-9]{1,15}$/,
      message: '分类别名必须是1-15个字母或数字',
      trigger: 'blur'
    }
  ]
}
const emit = defineEmits(['success'])
const submitForm = async () => {
  await formRef.value.validate()
  const res =
    formModel.value.id === -1
      ? await artAddChannelsService(formModel.value)
      : await artEditChannelsService(formModel.value)
  console.log(res)
  ElMessage({
    type: 'success',
    message: formModel.value.id === -1 ? '添加成功' : '编辑成功',
    duration: 1000
  })
  setTimeout(() => {
    dialogVisible.value = false
    formRef.value.resetFields()
    emit('success')
  }, 1000)
}
const open = (row: any) => {
  console.log(row)
  dialogVisible.value = true
  formModel.value = { ...row }
}
defineExpose({ open })
</script>
<template>
  <el-dialog
    v-model="dialogVisible"
    :title="formModel.id === -1 ? '添加分类' : '编辑分类'"
    width="500"
  >
    <el-form
      ref="formRef"
      :model="formModel"
      :rules="rules"
      label-width="100px"
      style="padding-right: 30px"
    >
      <el-form-item label="分类名称" prop="cate_name">
        <el-input
          placeholder="请输入分类名称"
          v-model="formModel.cate_name"
        ></el-input>
      </el-form-item>
      <el-form-item label="分类别名" prop="cate_alias">
        <el-input
          placeholder="请输入分类别名"
          v-model="formModel.cate_alias"
        ></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm"> 确认 </el-button>
      </div>
    </template>
  </el-dialog>
</template>
