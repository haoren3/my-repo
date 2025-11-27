<script setup lang="ts">
import PageContainer from '@/components/PageContainer.vue'
import ChannelEdit from '@/components/ChannelEdit.vue'
import { artGetChannelsService, artDeleteChannelsService } from '@/api/article'
import { Edit, Delete } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ref } from 'vue'
const channelList = ref<any[]>([])
const loading = ref(false)
const dialog = ref()
const getChannelList = async () => {
  loading.value = true
  const res = await artGetChannelsService()
  channelList.value = res.data.data
  loading.value = false
}
getChannelList()

const handleEdit = (row: any) => {
  dialog.value.open(row)
}
const handleDelete = async (row: any) => {
  ElMessageBox.confirm('确认是否删除?', '温馨提示', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    const res = await artDeleteChannelsService(row.id)
    console.log(res)
    ElMessage({
      type: 'success',
      message: '删除成功',
      duration: 1000
    })
    setTimeout(() => {
      getChannelList()
    }, 1000)
  })
}
const onAddChannel = () => {
  dialog.value.open({
    id: -1,
    cate_name: '',
    cate_alias: ''
  })
}
const onSuccess = () => {
  getChannelList()
}
</script>
<template>
  <PageContainer title="文章分类">
    <template #extra>
      <el-button type="primary" @click="onAddChannel">添加分类</el-button>
    </template>
    <template #default>
      <el-table v-loading="loading" :data="channelList" style="width: 100%">
        <el-table-column type="index" label="编号" width="200" />
        <el-table-column prop="cate_name" label="名称" />
        <el-table-column prop="cate_alias" label="别名" />
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button
              type="primary"
              :icon="Edit"
              circle
              plain
              size="small"
              @click="handleEdit(row)"
            ></el-button>
            <el-button
              plain
              size="small"
              type="danger"
              :icon="Delete"
              circle
              @click="handleDelete(row)"
            ></el-button>
          </template>
        </el-table-column>
        <template #empty>
          <el-empty description="没有数据" />
        </template>
      </el-table>
      <ChannelEdit ref="dialog" @success="onSuccess"></ChannelEdit>
    </template>
  </PageContainer>
</template>

<style lang="scss"></style>
