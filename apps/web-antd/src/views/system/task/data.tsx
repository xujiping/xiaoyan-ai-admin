import type { FormSchemaGetter } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { DictEnum } from '@vben/constants';
import { getPopupContainer } from '@vben/utils';

import { Tag, Progress } from 'ant-design-vue';

import { getDictOptions } from '#/utils/dict';

/**
 * 任务状态选项
 */
export const taskStatusOptions = [
  { color: 'default', label: '待开始', value: '0' },
  { color: 'processing', label: '进行中', value: '1' },
  { color: 'success', label: '已完成', value: '2' },
  { color: 'error', label: '已取消', value: '3' },
  { color: 'warning', label: '已暂停', value: '4' },
];

/**
 * 任务类型选项
 */
export const taskTypeOptions = [
  { label: '开发任务', value: 'development' },
  { label: '测试任务', value: 'testing' },
  { label: '设计任务', value: 'design' },
  { label: '运维任务', value: 'operation' },
  { label: '其他任务', value: 'other' },
];

/**
 * 优先级选项
 */
export const priorityOptions = [
  { color: 'error', label: '紧急', value: 'urgent' },
  { color: 'warning', label: '高', value: 'high' },
  { color: 'processing', label: '中', value: 'medium' },
  { color: 'default', label: '低', value: 'low' },
];

/**
 * 查询表单配置
 */
export const querySchema: FormSchemaGetter = () => [
  {
    component: 'Input',
    fieldName: 'taskName',
    label: '任务名称',
  },
  {
    component: 'Select',
    componentProps: {
      options: taskTypeOptions,
    },
    fieldName: 'taskType',
    label: '任务类型',
  },
  {
    component: 'Select',
    componentProps: {
      options: taskStatusOptions,
    },
    fieldName: 'status',
    label: '任务状态',
  },
  {
    component: 'Select',
    componentProps: {
      options: priorityOptions,
    },
    fieldName: 'priority',
    label: '优先级',
  },
  {
    component: 'Input',
    fieldName: 'assignee',
    label: '负责人',
  },
  {
    component: 'RangePicker',
    fieldName: 'startTime',
    label: '开始时间',
  },
  {
    component: 'RangePicker',
    fieldName: 'endTime',
    label: '结束时间',
  },
];

/**
 * 表格列配置
 */
export const columns: VxeGridProps['columns'] = [
  { type: 'checkbox', width: 60 },
  {
    title: '任务名称',
    field: 'taskName',
    width: 200,
    treeNode: true,
  },
  {
    title: '任务类型',
    field: 'taskType',
    width: 120,
    slots: {
      default: ({ row }) => {
        const found = taskTypeOptions.find(
          (item) => item.value === row.taskType,
        );
        return <Tag color="blue">{found?.label || row.taskType}</Tag>;
      },
    },
  },
  {
    title: '任务状态',
    field: 'status',
    width: 120,
    slots: {
      default: ({ row }) => {
        const found = taskStatusOptions.find(
          (item) => item.value === row.status,
        );
        if (found) {
          return <Tag color={found.color}>{found.label}</Tag>;
        }
        return <Tag>{row.status}</Tag>;
      },
    },
  },
  {
    title: '优先级',
    field: 'priority',
    width: 100,
    slots: {
      default: ({ row }) => {
        const found = priorityOptions.find(
          (item) => item.value === row.priority,
        );
        if (found) {
          return <Tag color={found.color}>{found.label}</Tag>;
        }
        return <Tag>{row.priority}</Tag>;
      },
    },
  },
  {
    title: '进度',
    field: 'progress',
    width: 120,
    slots: {
      default: ({ row }) => {
        return (
          <Progress
            percent={row.progress || 0}
            size="small"
            status={row.status === '2' ? 'success' : 'active'}
          />
        );
      },
    },
  },
  {
    title: '负责人',
    field: 'assignee',
    width: 120,
  },
  {
    title: '开始时间',
    field: 'startTime',
    width: 160,
  },
  {
    title: '结束时间',
    field: 'endTime',
    width: 160,
  },
  {
    title: '创建时间',
    field: 'createTime',
    width: 160,
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    width: 200,
  },
];

/**
 * 抽屉表单配置
 */
export const drawerSchema: FormSchemaGetter = () => [
  {
    component: 'Input',
    dependencies: {
      show: () => false,
      triggerFields: [''],
    },
    fieldName: 'taskId',
    label: '任务ID',
  },
  {
    component: 'Input',
    dependencies: {
      show: () => false,
      triggerFields: [''],
    },
    fieldName: 'parentId',
    label: '父任务ID',
  },
  {
    component: 'Input',
    fieldName: 'taskName',
    label: '任务名称',
    rules: 'required',
  },
  {
    component: 'Select',
    componentProps: {
      options: taskTypeOptions,
      getPopupContainer,
    },
    fieldName: 'taskType',
    label: '任务类型',
    rules: 'required',
  },
  {
    component: 'Select',
    componentProps: {
      options: taskStatusOptions,
      getPopupContainer,
    },
    defaultValue: '0',
    fieldName: 'status',
    label: '任务状态',
    rules: 'required',
  },
  {
    component: 'Select',
    componentProps: {
      options: priorityOptions,
      getPopupContainer,
    },
    defaultValue: 'medium',
    fieldName: 'priority',
    label: '优先级',
    rules: 'required',
  },
  {
    component: 'InputNumber',
    componentProps: {
      min: 0,
      max: 100,
      formatter: (value: number) => `${value}%`,
      parser: (value: string) => value.replace('%', ''),
    },
    defaultValue: 0,
    fieldName: 'progress',
    label: '任务进度',
  },
  {
    component: 'Input',
    fieldName: 'assignee',
    label: '负责人',
    rules: 'required',
  },
  {
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      getPopupContainer,
    },
    fieldName: 'startTime',
    label: '开始时间',
  },
  {
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      getPopupContainer,
    },
    fieldName: 'endTime',
    label: '结束时间',
  },
  {
    component: 'Textarea',
    fieldName: 'description',
    formItemClass: 'col-span-2',
    label: '任务描述',
  },
  {
    component: 'Textarea',
    fieldName: 'remark',
    formItemClass: 'col-span-2',
    label: '备注',
  },
];