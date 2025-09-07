<script setup lang="ts">
import { computed, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';
import { $t } from '@vben/locales';
import { cloneDeep } from '@vben/utils';

import { useVbenForm } from '#/adapter/form';
import { taskAdd, taskInfo, taskUpdate } from '#/api/system/task';

import { drawerSchema } from './data';

const emit = defineEmits<{ reload: [] }>();

const isUpdate = ref(false);
const title = computed(() => {
  return isUpdate.value ? $t('pages.common.edit') : $t('pages.common.add');
});

const [BasicForm, formApi] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-full',
    },
    formItemClass: 'col-span-2',
  },
  layout: 'vertical',
  schema: drawerSchema(),
  showDefaultActions: false,
  wrapperClass: 'grid-cols-2',
});

const [BasicDrawer, drawerApi] = useVbenDrawer({
  onCancel: handleCancel,
  onConfirm: handleConfirm,
  async onOpenChange(isOpen) {
    if (!isOpen) {
      return null;
    }
    drawerApi.drawerLoading(true);
    const { id, parentId } = drawerApi.getData() as { 
      id?: number | string; 
      parentId?: number | string; 
    };
    isUpdate.value = !!id;

    if (isUpdate.value && id) {
      // 编辑模式：加载任务信息
      const record = await taskInfo(id);
      await formApi.setValues(record);
    } else {
      // 新增模式：设置父任务ID
      await formApi.resetForm();
      if (parentId !== undefined) {
        await formApi.setFieldValue('parentId', parentId);
      }
    }

    drawerApi.drawerLoading(false);
  },
});

async function handleConfirm() {
  try {
    drawerApi.drawerLoading(true);
    const { valid } = await formApi.validate();
    if (!valid) {
      return;
    }
    
    // formApi.getValues拿到的是一个readonly对象，不能直接修改，需要cloneDeep
    const data = cloneDeep(await formApi.getValues());
    
    // 处理日期格式
    if (data.startTime) {
      data.startTime = data.startTime.format('YYYY-MM-DD HH:mm:ss');
    }
    if (data.endTime) {
      data.endTime = data.endTime.format('YYYY-MM-DD HH:mm:ss');
    }
    
    await (isUpdate.value ? taskUpdate(data) : taskAdd(data));
    emit('reload');
    await handleCancel();
  } catch (error) {
    console.error(error);
  } finally {
    drawerApi.drawerLoading(false);
  }
}

async function handleCancel() {
  drawerApi.close();
  await formApi.resetForm();
}

// 暴露drawerApi给父组件使用
defineExpose({
  drawerApi,
});
</script>

<template>
  <BasicDrawer :close-on-click-modal="false" :title="title" class="w-[600px]">
    <BasicForm />
  </BasicDrawer>
</template>