<template>
    <button class="my-button" :class="[`my-button--${type}`]" @click="$emit('click', $event)">
        <slot />
    </button>
</template>


<script lang="ts">
export default {
    name: 'myButton'
}
</script>
<script setup lang="ts">
// 定义 Props 类型
interface Props {
    type?: 'primary' | 'success' | 'danger' | 'default'
}

// 定义 Props 默认值
withDefaults(defineProps<Props>(), {
    type: 'default'
})

// 定义事件
defineEmits<{
    click: [e: MouseEvent]
}>()
</script>

<style lang="scss" scoped>
.my-button {
    padding: 8px 16px;
    border: none;
    border-radius: 4px;
    cursor: pointer;

    &--default {
        background: #fff;
        border: 1px solid #dcdfe6;
    }

    &--primary {
        background: #409eff;
        color: #fff;
    }

    &--success {
        background: #67c23a;
        color: #fff;
    }

    &--danger {
        background: #f56c6c;
        color: #fff;
    }
}
</style>