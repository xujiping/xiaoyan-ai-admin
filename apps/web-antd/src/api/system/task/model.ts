/**
 * 任务信息
 */
export interface Task {
  /** 任务ID */
  taskId?: number;
  /** 父任务ID，0表示顶级任务 */
  parentId?: number;
  /** 任务标题 */
  taskTitle: string;
  /** 任务类型：personal/work */
  taskType: string;
  /** 任务状态：pending/in_progress/completed/cancelled */
  taskStatus: string;
  /** 优先级：1高 2中 3低 */
  priorityLevel?: number;
  /** 任务进度百分比 */
  taskProgress?: number;
  /** 任务负责人 */
  assignedUserId?: number;
  /** 任务创建人 */
  creatorUserId?: number;
  /** 计划开始时间 */
  plannedStartTime?: string;
  /** 计划结束时间 */
  plannedEndTime?: string;
  /** 实际开始时间 */
  actualStartTime?: string;
  /** 实际结束时间 */
  actualEndTime?: string;
  /** 任务详细内容 */
  taskContent?: string;
  /** 备注信息 */
  remark?: string;
  /** 创建时间 */
  createTime?: string;
  /** 更新时间 */
  updateTime?: string;
  /** 子任务列表 */
  children?: Task[];
}

/**
 * 任务树形结构视图对象
 */
export interface TaskTreeVo {
  /** 任务ID */
  taskId?: number;
  /** 父任务ID，0表示顶级任务 */
  parentId?: number;
  /** 父任务标题 */
  parentTitle?: string;
  /** 任务类型：personal/work */
  taskType?: string;
  /** 任务类型名称 */
  taskTypeName?: string;
  /** 任务标题 */
  taskTitle?: string;
  /** 任务详细内容 */
  taskContent?: string;
  /** 任务状态：pending/in_progress/completed/cancelled */
  taskStatus?: string;
  /** 任务状态名称 */
  taskStatusName?: string;
  /** 优先级：1高 2中 3低 */
  priorityLevel?: number;
  /** 优先级名称 */
  priorityLevelName?: string;
  /** 计划开始时间 */
  plannedStartTime?: string;
  /** 计划结束时间 */
  plannedEndTime?: string;
  /** 实际开始时间 */
  actualStartTime?: string;
  /** 实际结束时间 */
  actualEndTime?: string;
  /** 任务进度百分比 */
  taskProgress?: number;
  /** 任务负责人 */
  assignedUserId?: number;
  /** 负责人姓名 */
  assignedUserName?: string;
  /** 任务创建人 */
  creatorUserId?: number;
  /** 创建人姓名 */
  creatorUserName?: string;
  /** 创建时间 */
  createTime?: string;
  /** 更新时间 */
  updateTime?: string;
  /** 备注信息 */
  remark?: string;
  /** 子任务列表 */
  children?: TaskTreeVo[];
  
  // 兼容旧字段名
  /** @deprecated 使用 taskTitle */
  taskName?: string;
  /** @deprecated 使用 taskStatus */
  status?: string;
  /** @deprecated 使用 priorityLevel */
  priority?: string;
  /** @deprecated 使用 taskProgress */
  progress?: number;
  /** @deprecated 使用 assignedUserId */
  assignee?: string;
  /** @deprecated 使用 plannedStartTime */
  startTime?: string;
  /** @deprecated 使用 plannedEndTime */
  endTime?: string;
  /** @deprecated 使用 taskContent */
  description?: string;
}

/**
 * 任务查询参数
 */
export interface TaskQuery {
  /** 任务标题 */
  taskTitle?: string;
  /** 任务类型：personal/work */
  taskType?: string;
  /** 任务状态：pending/in_progress/completed/cancelled */
  taskStatus?: string;
  /** 优先级：1高 2中 3低 */
  priorityLevel?: number;
  /** 任务负责人 */
  assignedUserId?: number;
  /** 任务创建人 */
  creatorUserId?: number;
  /** 计划开始时间 */
  plannedStartTime?: string;
  /** 计划结束时间 */
  plannedEndTime?: string;
  /** 实际开始时间 */
  actualStartTime?: string;
  /** 实际结束时间 */
  actualEndTime?: string;
  /** 任务详细内容 */
  taskContent?: string;
  /** 备注信息 */
  remark?: string;
}

/**
 * 任务状态更新参数
 */
export interface TaskStatusUpdate {
  /** 任务ID */
  taskId: number;
  /** 任务状态：pending/in_progress/completed/cancelled */
  taskStatus: string;
  /** @deprecated 使用 taskStatus */
  status?: string;
}

/**
 * 任务进度更新参数
 */
export interface TaskProgressUpdate {
  /** 任务ID */
  taskId: number;
  /** 任务进度百分比 */
  taskProgress: number;
  /** @deprecated 使用 taskProgress */
  progress?: number;
}