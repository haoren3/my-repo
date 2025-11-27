<script setup lang="ts">
import { artGetChannelsService } from '@/api/article'
import { ref, defineProps, defineEmits } from 'vue'
defineProps({
  modelValue: {
    type: [String, Number]
  }
})
const emit = defineEmits(['update:modelValue'])
const channelList: any = ref([])
const getChannelList = async () => {
  const res = await artGetChannelsService()
  console.log(res)
  channelList.value = res.data.data
}
getChannelList()
</script>
<template>
  <el-select
    :modelValue="modelValue"
    @update:modelValue="emit('update:modelValue', $event)"
  >
    <el-option
      v-for="channel in channelList"
      :label="channel.cate_name"
      :value="channel.id"
      :key="channel.id"
    ></el-option>
  </el-select>
</template>
