<script setup lang="ts">
import PageContainer from '@/components/PageContainer.vue'
import ChannelSelect from '@/components/ChannelSelect.vue'
import ArticleEdit from '@/components/ArticleEdit.vue'
import { artGetListServive, artDeleteArtServive } from '@/api/article'
import { formatTime } from '@/utils/format'
import { Edit, Delete } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ref } from 'vue'
const loading = ref(false)
const background = ref(false)
const articleList = ref([])
const total = ref(0)
const params = ref({
  pagenum: 1,
  pagesize: 5,
  cate_id: '',
  state: ''
})
const articleEditRef = ref()
const getArticleList = async () => {
  loading.value = true
  const res = await artGetListServive(params.value)
  articleList.value = res.data.data
  total.value = res.data.total
  console.log(res)
  loading.value = false
}
getArticleList()
const onSearch = () => {
  params.value.pagenum = 1
  getArticleList()
}
const onReset = () => {
  params.value.pagenum = 1
  params.value.cate_id = ''
  params.value.state = ''
  getArticleList()
}
//当前的每页条数
const handleSizeChange = (val: number) => {
  //重新渲染每页的数量
  params.value.pagesize = val
  params.value.pagenum = 1
  //重新获取文章列表
  getArticleList()
}
//页码变化
const handleCurrentChange = (val: number) => {
  //重新渲染当前页码
  params.value.pagenum = val
  //重新获取文章列表
  getArticleList()
}
const OnEditArticle = (row: any) => {
  articleEditRef.value.open(row)
}
const OnDeleteArticle = async (row: any) => {
  await ElMessageBox.confirm('确认删除该文章吗？', 'T提示', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning'
  })
  const res = await artDeleteArtServive(row.id)
  console.log(res)
  ElMessage({
    type: 'success',
    message: '删除成功'
  })
  getArticleList()
}

const onAddAriticle = () => {
  articleEditRef.value.open({})
}
const onSuccessAdd = (type: string) => {
  if (type === 'add') {
    const lastPage = Math.ceil((total.value + 1) / params.value.pagesize)
    params.value.pagenum = lastPage
    getArticleList()
  } else {
    getArticleList()
  }
}
</script>
<template>
  <page-container title="文章管理">
    <template #extra>
      <el-button type="primary" @click="onAddAriticle">添加文章</el-button>
    </template>
    <el-form inline>
      <el-form-item label="文章分类" style="width: 30%">
        <channel-select v-model="params.cate_id"></channel-select>
      </el-form-item>
      <el-form-item label="文章状态" style="width: 30%">
        <el-select v-model="params.state">
          <el-option label="已发布" value="已发布"></el-option>
          <el-option label="草稿" value="草稿"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item style="width: 20%">
        <el-button @click="onSearch" type="primary">搜索</el-button>
        <el-button @click="onReset">重置</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="loading" :data="articleList" prop="title">
      <el-table-column label="文章标题" prop="title">
        <template #default="{ row }">
          <el-link type="primary" :underline="false">{{ row.title }}</el-link>
        </template>
      </el-table-column>
      <el-table-column label="分类" prop="cate_name"></el-table-column>
      <el-table-column label="发表时间" prop="pub_date">
        <template #default="{ row }">
          {{ formatTime(row.pub_date) }}
        </template>
      </el-table-column>
      <el-table-column label="状态" prop="state"></el-table-column>
      <el-table-column label="操作">
        <template #default="{ row }">
          <el-button
            circle
            plain
            type="primary"
            :icon="Edit"
            @click="OnEditArticle(row)"
          ></el-button>
          <el-button
            circle
            plain
            type="danger"
            :icon="Delete"
            @click="OnDeleteArticle(row)"
          ></el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      v-model:current-page="params.pagenum"
      v-model:page-size="params.pagesize"
      :page-sizes="[2, 3, 5, 10]"
      :background="background"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      style="margin-top: 20px; justify-content: flex-end"
    />
    <ArticleEdit ref="articleEditRef" @success="onSuccessAdd"></ArticleEdit>
  </page-container>
</template>
<style lang="scss" scoped></style>
