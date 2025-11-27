<script setup lang="ts">
defineProps({
  title: {
    type: String,
    default: ''
  }
})
</script>
<template>
  <div class="page-container">
    <div class="header">
      <span>{{ title }}</span>
      <div class="extra">
        <slot name="extra"></slot>
      </div>
    </div>
    <hr />
    <br />
    <slot></slot>
  </div>
</template>
<style lang="scss" scoped>
.page-container {
  min-height: 100%;
  box-sizing: border-box;
  background-color: white;
  padding: 20px;
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }
}
</style>
