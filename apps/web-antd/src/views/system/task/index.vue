<template>
  <div class="task-management">
    <div class="task-layout">
      <!-- 左侧任务列表 -->
      <div class="task-list-panel">
        <div class="panel-header">
          <h3>任务列表</h3>
          <Button type="primary" @click="showAddModal">
            <PlusOutlined /> 新增任务
          </Button>
        </div>
        
        <!-- 搜索和筛选 -->
        <div class="filter-section">
          <Input
            v-model:value="searchText"
            placeholder="搜索任务名称"
            allow-clear
            style="margin-bottom: 8px"
          >
            <template #prefix>
              <SearchOutlined />
            </template>
          </Input>
          
          <Row :gutter="8">
            <Col :span="8">
              <Select
                v-model:value="filterStatus"
                placeholder="状态"
                allow-clear
                size="small"
              >
                <SelectOption value="pending">待处理</SelectOption>
                <SelectOption value="in_progress">进行中</SelectOption>
                <SelectOption value="completed">已完成</SelectOption>
                <SelectOption value="cancelled">已取消</SelectOption>
              </Select>
            </Col>
            <Col :span="8">
              <Select
                v-model:value="filterPriority"
                placeholder="优先级"
                allow-clear
                size="small"
              >
                <SelectOption value="high">高</SelectOption>
                <SelectOption value="medium">中</SelectOption>
                <SelectOption value="low">低</SelectOption>
              </Select>
            </Col>
            <Col :span="8">
              <Select
                v-model:value="filterType"
                placeholder="类型"
                allow-clear
                size="small"
              >
                <SelectOption value="personal">个人</SelectOption>
                <SelectOption value="work">工作</SelectOption>
              </Select>
            </Col>
          </Row>
        </div>
        
        <!-- 任务树 -->
        <div class="task-tree">
          <Tree
             v-model:selectedKeys="selectedKeys"
             :tree-data="filteredTaskTree"
             :field-names="{ children: 'children', title: 'taskTitle', key: 'key' }"
             @select="handleTaskSelect"
           >
            <template #title="{ taskTitle, taskStatus, priorityLevel, taskProgress }">
              <div class="task-node">
                <div class="task-info">
                  <span class="task-name">{{ taskTitle }}</span>
                  <div class="task-meta">
                    <Tag :color="getStatusColor(taskStatus)" size="small">{{ getStatusText(taskStatus) }}</Tag>
                    <Tag :color="getPriorityColor(priorityLevel)" size="small">{{ getPriorityText(priorityLevel) }}</Tag>
                  </div>
                </div>
                <div class="task-progress">
                  <Progress :percent="taskProgress || 0" size="small" :show-info="false" />
                </div>
              </div>
            </template>
          </Tree>
        </div>
      </div>
      
      <!-- 右侧任务编辑 -->
      <div class="task-edit-panel">
        <div class="panel-header">
          <h3>{{ selectedTask ? '编辑任务' : '任务详情' }}</h3>
          <div class="header-actions">
            <span v-if="autoSaveTimer" class="auto-save-indicator">
              自动保存中...
            </span>
            <div v-if="selectedTask" style="display: flex; gap: 12px;">
              <Button @click="handleSave" :loading="saveLoading" type="primary">
                保存
              </Button>
              <Button @click="handleDelete" danger>
                删除
              </Button>
            </div>
          </div>
        </div>
        
        <div v-if="selectedTask" class="edit-form">
          <Form :model="formData" layout="vertical">
            <Row :gutter="16">
              <Col :span="12">
                <FormItem label="任务标题" required>
                  <Input v-model:value="formData.taskTitle" @change="handleFormChange" />
                </FormItem>
              </Col>
              <Col :span="12">
                <FormItem label="任务类型" required>
                  <Select v-model:value="formData.taskType" @change="handleFormChange">
                    <SelectOption value="personal">个人任务</SelectOption>
                    <SelectOption value="work">工作任务</SelectOption>
                  </Select>
                </FormItem>
              </Col>
            </Row>
            
            <Row :gutter="16">
              <Col :span="8">
                <FormItem label="状态">
                  <Select v-model:value="formData.taskStatus" @change="handleFormChange">
                    <SelectOption value="pending">待处理</SelectOption>
                    <SelectOption value="in_progress">进行中</SelectOption>
                    <SelectOption value="completed">已完成</SelectOption>
                    <SelectOption value="cancelled">已取消</SelectOption>
                  </Select>
                </FormItem>
              </Col>
              <Col :span="8">
                <FormItem label="优先级">
                  <Select v-model:value="formData.priorityLevel" @change="handleFormChange">
                    <SelectOption :value="1">高</SelectOption>
                    <SelectOption :value="2">中</SelectOption>
                    <SelectOption :value="3">低</SelectOption>
                  </Select>
                </FormItem>
              </Col>
              <Col :span="8">
                <FormItem label="进度">
                  <Slider v-model:value="formData.taskProgress" @change="handleFormChange" />
                </FormItem>
              </Col>
            </Row>
            
            <Row :gutter="16">
              <Col :span="12">
                <FormItem label="计划开始时间">
                  <DatePicker 
                    v-model:value="formData.plannedStartTime" 
                    style="width: 100%"
                    @change="handleFormChange"
                  />
                </FormItem>
              </Col>
              <Col :span="12">
                <FormItem label="计划结束时间">
                  <DatePicker 
                    v-model:value="formData.plannedEndTime" 
                    style="width: 100%"
                    @change="handleFormChange"
                  />
                </FormItem>
              </Col>
            </Row>
            
            <FormItem label="负责人">
              <Input v-model:value="formData.assignedUserId" @change="handleFormChange" />
            </FormItem>
            
            <FormItem label="任务内容">
              <TextArea 
                v-model:value="formData.taskContent" 
                :rows="4" 
                @change="handleFormChange"
              />
            </FormItem>
            
            <FormItem label="备注">
              <TextArea 
                v-model:value="formData.remark" 
                :rows="2" 
                @change="handleFormChange"
              />
            </FormItem>
          </Form>
        </div>
        
        <div v-else class="empty-state">
          <Empty description="请从左侧任务列表中选择一个任务进行编辑" />
        </div>
      </div>
    </div>

    <!-- 新增任务模态框 -->
    <Modal
      v-model:open="addModalVisible"
      title="新增任务"
      width="600px"
      @ok="handleAddTask"
      @cancel="handleAddCancel"
    >
      <Form
        ref="addFormRef"
        :model="addForm"
        :rules="addFormRules"
        layout="vertical"
      >
        <Row :gutter="16">
          <Col :span="12">
            <FormItem label="任务标题" name="taskTitle">
              <Input v-model:value="addForm.taskTitle" placeholder="请输入任务标题" />
            </FormItem>
          </Col>
          <Col :span="12">
            <FormItem label="优先级" name="priority">
              <div class="priority-tags">
                <Tag 
                  :class="{ 
                    'priority-tag': true, 
                    'priority-low': addForm.priorityLevel === 3,
                    'priority-unselected': addForm.priorityLevel !== 3
                  }"
                  @click="addForm.priorityLevel = 3"
                  style="cursor: pointer; margin-right: 8px;"
                >
                  低
                </Tag>
                <Tag 
                  :class="{ 
                    'priority-tag': true, 
                    'priority-medium': addForm.priorityLevel === 2,
                    'priority-unselected': addForm.priorityLevel !== 2
                  }"
                  @click="addForm.priorityLevel = 2"
                  style="cursor: pointer; margin-right: 8px;"
                >
                  中
                </Tag>
                <Tag 
                  :class="{ 
                    'priority-tag': true, 
                    'priority-high': addForm.priorityLevel === 1,
                    'priority-unselected': addForm.priorityLevel !== 1
                  }"
                  @click="addForm.priorityLevel = 1"
                  style="cursor: pointer;"
                >
                  高
                </Tag>
              </div>
            </FormItem>
          </Col>
        </Row>
        
        <Row :gutter="16">
           <Col :span="12">
             <FormItem label="任务状态" name="taskStatus">
               <Select v-model:value="addForm.taskStatus" placeholder="请选择状态">
                 <SelectOption value="pending">
                   <Badge status="default" text="待处理" />
                 </SelectOption>
                 <SelectOption value="in_progress">
                   <Badge status="processing" text="进行中" />
                 </SelectOption>
                 <SelectOption value="completed">
                   <Badge status="success" text="已完成" />
                 </SelectOption>
                 <SelectOption value="cancelled">
                   <Badge status="error" text="已取消" />
                 </SelectOption>
               </Select>
             </FormItem>
           </Col>
           <Col :span="12">
             <FormItem label="进度" name="taskProgress">
               <Slider
                 v-model:value="addForm.taskProgress"
                 :min="0"
                 :max="100"
                 :step="5"
:tooltip-formatter="(value: number) => `${value}%`"
               />
             </FormItem>
           </Col>
         </Row>
        
        <Row :gutter="16">
           <Col :span="12">
             <FormItem label="计划开始时间" name="plannedStartTime">
               <DatePicker
                 v-model:value="addForm.plannedStartTime"
                 style="width: 100%"
                 placeholder="请选择开始时间"
                 format="YYYY-MM-DD"
               />
             </FormItem>
           </Col>
           <Col :span="12">
             <FormItem label="计划结束时间" name="plannedEndTime">
               <DatePicker
                 v-model:value="addForm.plannedEndTime"
                 style="width: 100%"
                 placeholder="请选择结束时间"
                 format="YYYY-MM-DD"
               />
             </FormItem>
           </Col>
         </Row>
         
         <FormItem label="任务内容" name="taskContent">
           <TextArea
             v-model:value="addForm.taskContent"
             placeholder="请输入任务描述"
             :rows="4"
             show-count
             :maxlength="500"
           />
        </FormItem>
      </Form>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, onMounted, nextTick } from 'vue';
import {
  Button,
  Input,
  Tree,
  Card,
  Space,
  Divider,
  Tag,
  Progress,
  Tooltip,
  Popconfirm,
  Form,
  Row,
  Col,
  Select,
  DatePicker,
  Slider,
  Empty,
  message,
  Modal,
  Badge
} from 'ant-design-vue';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons-vue';
import { taskTree, taskAdd, taskUpdate, taskRemove } from '#/api/system/task';
import type { Task, TaskTreeVo } from '#/api/system/task/model';
import type { Key } from 'ant-design-vue/es/_util/type';
import type { FormInstance, Rule } from 'ant-design-vue/es/form';
import dayjs, { type Dayjs } from 'dayjs';

const { TextArea } = Input;
const { Item: FormItem } = Form;
const { Option: SelectOption } = Select;

// 响应式数据
const selectedTask = ref<Task | null>(null);
const selectedKeys = ref<string[]>([]);
const taskTreeData = ref<TaskTreeVo[]>([]);
const loading = ref(false);
const saveLoading = ref(false);
const searchText = ref('');
const filterStatus = ref('');
const filterType = ref('');
const filterPriority = ref('');
const autoSaveTimer = ref<number | null>(null);

// 新增任务相关
const addModalVisible = ref(false);
const addFormRef = ref<FormInstance>();
const addForm = reactive({
  taskTitle: '',
  priorityLevel: 2,
  taskStatus: 'pending',
  taskProgress: 0,
  plannedStartTime: undefined as Dayjs | undefined,
  plannedEndTime: undefined as Dayjs | undefined,
  taskContent: ''
});

// 表单验证规则
const addFormRules: Record<string, Rule[]> = {
  taskTitle: [
    { required: true, message: '请输入任务标题', trigger: 'blur' },
    { min: 2, max: 50, message: '任务标题长度在 2 到 50 个字符', trigger: 'blur' }
  ],
  priorityLevel: [
    { required: true, message: '请选择优先级', trigger: 'change' }
  ],
  taskStatus: [
    { required: true, message: '请选择状态', trigger: 'change' }
  ]
};

// 表单数据
const formData = reactive<any>({
  taskTitle: '',
  taskType: '',
  taskStatus: '',
  priorityLevel: 0,
  taskProgress: 0,
  assignedUserId: 0,
  plannedStartTime: '',
  plannedEndTime: '',
  taskContent: '',
  remark: ''
});

// 转换树形数据为Tree组件需要的格式
function transformTreeData(tasks: TaskTreeVo[]): any[] {
  return tasks.map(task => ({
    ...task,
    key: task.taskId,
    children: task.children ? transformTreeData(task.children) : undefined
  }));
}

// 计算属性 - 过滤后的任务树
const filteredTaskTree = computed(() => {
  if (!taskTreeData.value.length) return [];
  
  const filtered = filterTasks(taskTreeData.value);
  return transformTreeData(filtered);
});

// 过滤任务函数
function filterTasks(tasks: TaskTreeVo[]): TaskTreeVo[] {
  return tasks.filter(task => {
    // 搜索文本过滤
    if (searchText.value && !task.taskTitle?.toLowerCase().includes(searchText.value.toLowerCase())) {
      return false;
    }
    
    // 状态过滤
    if (filterStatus.value && task.taskStatus !== filterStatus.value) {
      return false;
    }
    
    // 优先级过滤
    if (filterPriority.value && task.priorityLevel !== filterPriority.value) {
      return false;
    }
    
    // 类型过滤
    if (filterType.value && task.taskType !== filterType.value) {
      return false;
    }
    
    return true;
  }).map(task => ({
    ...task,
    children: task.children && Array.isArray(task.children) ? filterTasks(task.children) : []
  }));
}

// 加载任务树
async function loadTaskTree() {
  try {
    loading.value = true;
    const response = await taskTree();
    taskTreeData.value = response || [];
  } catch (error) {
    message.error('加载任务列表失败');
  } finally {
    loading.value = false;
  }
}

// 选择任务
function handleTaskSelect(selectedKeys: Key[]) {
  if (selectedKeys.length > 0 && selectedKeys[0] !== undefined) {
    const taskId = selectedKeys[0].toString();
    const task = findTaskById(taskTreeData.value, taskId);
    if (task && task.taskId) {
      selectedTask.value = task as Task;
      // 填充表单数据
      Object.assign(formData, {
        taskId: task.taskId,
        taskTitle: task.taskTitle || '',
        taskType: task.taskType || '',
        taskStatus: task.taskStatus || '',
        priorityLevel: task.priorityLevel || 0,
        taskProgress: task.taskProgress || 0,
        assignedUserId: task.assignedUserId || 0,
        plannedStartTime: task.plannedStartTime || '',
        plannedEndTime: task.plannedEndTime || '',
        taskContent: task.taskContent || '',
        remark: task.remark || ''
      });
    }
  }
}

// 查找任务
function findTaskById(tasks: TaskTreeVo[], id: string): TaskTreeVo | null {
  for (const task of tasks) {
    if (task?.taskId?.toString() === id) {
      return task;
    }
    if (task?.children && Array.isArray(task.children) && task.children.length > 0) {
      const found = findTaskById(task.children, id);
      if (found) return found;
    }
  }
   return null;
 }

// 表单变化处理
function handleFormChange() {
  if (!selectedTask.value) return;
  
  // 清除之前的定时器
  if (autoSaveTimer.value) {
    clearTimeout(autoSaveTimer.value);
  }
  
  // 设置新的自动保存定时器（2秒后保存）
  autoSaveTimer.value = window.setTimeout(() => {
    handleSave();
  }, 2000);
}

// 保存任务
async function handleSave() {
  if (!selectedTask.value) return;
  
  try {
    saveLoading.value = true;
    
    const saveData = {
      ...formData,
      taskId: selectedTask.value.taskId
    };
    
    await taskUpdate(saveData);
    message.success('保存成功');
    
    // 重新加载任务树
    await loadTaskTree();
  } catch (error) {
    message.error('保存失败');
  } finally {
    saveLoading.value = false;
  }
}

// 新增任务
function handleAdd() {
  // 这里可以打开新增任务的弹窗或跳转到新增页面
  message.info('新增任务功能待实现');
}

// 删除任务
async function handleDelete() {
  if (!selectedTask.value?.taskId) return;
  
  try {
    await taskRemove([selectedTask.value.taskId]);
    message.success('删除成功');
    
    // 清空选中状态
    selectedTask.value = null;
    selectedKeys.value = [];
    
    // 重新加载任务树
    await loadTaskTree();
  } catch (error) {
    message.error('删除失败');
  }
}

// 显示新增任务模态框
function showAddModal() {
  addModalVisible.value = true;
  // 重置表单
  Object.assign(addForm, {
    taskTitle: '',
    priorityLevel: 2,
    taskStatus: 'pending',
    taskProgress: 0,
    plannedStartTime: null,
    plannedEndTime: null,
    taskContent: ''
  });
  // 表单数据已通过 reactive 对象重置
}

// 处理新增任务
async function handleAddTask() {
  try {
    if (addFormRef.value) {
      await addFormRef.value.validateFields();
    }
    
    // 生成新任务ID
    const newTaskId = taskTreeData.value.length > 0 
      ? Math.max(...getAllTaskIds(taskTreeData.value)) + 1 
      : 1;
    
    const taskData = {
       ...addForm,
       taskId: newTaskId,
       plannedStartTime: addForm.plannedStartTime ? addForm.plannedStartTime.format('YYYY-MM-DD') : '',
       plannedEndTime: addForm.plannedEndTime ? addForm.plannedEndTime.format('YYYY-MM-DD') : '',
       taskType: 'personal', // 默认个人任务
       assignedUserId: 0,
       remark: '',
       parentId: undefined,
       createTime: new Date().toISOString(),
       children: []
     };
     
     // 调用API保存任务
     await taskAdd(taskData);
     
     // 将新任务添加到本地数据中
     taskTreeData.value.push(taskData as unknown as TaskTreeVo);
    
    message.success('新增任务成功');
    
    addModalVisible.value = false;
    await loadTaskTree();
  } catch (error: any) {
    if (error.errorFields) {
      message.error('请检查表单输入');
    } else {
      message.error('新增任务失败');
    }
  }
}

// 获取所有任务ID的辅助函数
function getAllTaskIds(tasks: TaskTreeVo[]): number[] {
  const ids: number[] = [];
  
  function collectIds(taskList: TaskTreeVo[]) {
    for (const task of taskList) {
      if (task.taskId) {
        ids.push(typeof task.taskId === 'string' ? parseInt(task.taskId) : task.taskId);
      }
      if (task.children && Array.isArray(task.children)) {
        collectIds(task.children);
      }
    }
  }
  
  collectIds(tasks);
  return ids;
}

// 取消新增任务
function handleAddCancel() {
  addModalVisible.value = false;
}

// 获取状态颜色
function getStatusColor(taskStatus: string) {
  const colors = {
    pending: 'orange',
    in_progress: 'blue',
    completed: 'green',
    cancelled: 'red'
  };
  return colors[taskStatus as keyof typeof colors] || 'default';
}

// 获取状态文本
function getStatusText(taskStatus: string) {
  const texts = {
    pending: '待处理',
    in_progress: '进行中',
    completed: '已完成',
    cancelled: '已取消'
  };
  return texts[taskStatus as keyof typeof texts] || taskStatus;
}

// 获取优先级颜色
function getPriorityColor(priorityLevel: number) {
  const colors = {
    1: 'red',
    2: 'orange',
    3: 'green'
  };
  return colors[priorityLevel as keyof typeof colors] || 'default';
}

// 获取优先级文本
function getPriorityText(priorityLevel: number) {
  const texts = {
    1: '高',
    2: '中',
    3: '低'
  };
  return texts[priorityLevel as keyof typeof texts] || priorityLevel;
}

// 监听筛选条件变化
watch(
  [searchText, filterStatus, filterType, filterPriority],
  () => {
    // 筛选条件变化时重新过滤
  },
  { deep: true }
);

// 组件挂载时加载数据
onMounted(() => {
  loadTaskTree();
});
</script>

<style scoped>
.task-management {
  height: 100%;
  padding: 16px;
}

.task-layout {
  display: flex;
  height: calc(100vh - 120px);
  gap: 16px;
}

.task-list-panel {
  width: 400px;
  background: #fff;
  border-radius: 6px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}

.task-edit-panel {
  flex: 1;
  background: #fff;
  border-radius: 6px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
}

.panel-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.header-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.filter-section {
  margin-bottom: 16px;
}

.task-tree {
  flex: 1;
  overflow-y: auto;
}

.task-node {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 4px 0;
}

.task-info {
  flex: 1;
  min-width: 0;
}

.task-name {
  display: block;
  font-weight: 500;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.task-meta {
  display: flex;
  gap: 4px;
}

.task-progress {
  width: 60px;
  margin-left: 8px;
}

.edit-form {
  flex: 1;
  overflow-y: auto;
}

.empty-state {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.auto-save-indicator {
  color: #52c41a;
  font-size: 12px;
}

:deep(.ant-tree-node-content-wrapper) {
  width: 100%;
}

:deep(.ant-tree-title) {
  width: 100%;
}

/* 优先级标签样式 */
.priority-tags {
  display: flex;
  gap: 8px;
}

.priority-tag {
  transition: all 0.2s ease;
  border: 1px solid #d9d9d9;
  background-color: #fafafa;
  color: #666;
  font-weight: normal;
  transform-origin: center;
  position: relative;
}

.priority-tag:hover {
  border-color: #40a9ff;
  transform: scale(1.02);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* 未选中状态 */
.priority-tag.priority-unselected {
  border: 1px solid #d9d9d9;
  background-color: #fafafa;
  color: #666;
  transform: scale(1);
}

.priority-tag.priority-unselected:hover {
  transform: scale(1.02);
}

/* 选中状态 - 低优先级 */
.priority-tag.priority-low {
  border-color: #52c41a;
  background-color: #52c41a;
  color: white;
  font-weight: 500;
  transform: scale(1.05);
  box-shadow: 0 2px 8px rgba(82, 196, 26, 0.3);
}

.priority-tag.priority-low:hover {
  transform: scale(1.08);
}

/* 选中状态 - 中优先级 */
.priority-tag.priority-medium {
  border-color: #fa8c16;
  background-color: #fa8c16;
  color: white;
  font-weight: 500;
  transform: scale(1.05);
  box-shadow: 0 2px 8px rgba(250, 140, 22, 0.3);
}

.priority-tag.priority-medium:hover {
  transform: scale(1.08);
}

/* 选中状态 - 高优先级 */
.priority-tag.priority-high {
  border-color: #ff4d4f;
  background-color: #ff4d4f;
  color: white;
  font-weight: 500;
  transform: scale(1.05);
  box-shadow: 0 2px 8px rgba(255, 77, 79, 0.3);
}

.priority-tag.priority-high:hover {
  transform: scale(1.08);
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .task-layout {
    flex-direction: column;
    height: auto;
  }
  
  .task-list-panel {
    width: 100%;
    height: 400px;
  }
  
  .task-edit-panel {
    height: 600px;
  }
}

@media (max-width: 768px) {
  .task-management {
    padding: 12px;
  }
  
  .task-layout {
    gap: 12px;
  }
  
  .task-list-panel,
  .task-edit-panel {
    padding: 16px;
  }
}
</style>