export interface Task {
  /** 任务ID */
  taskId: number;
  /** 父任务ID */
  parentId: number;
  /** 任务名称 */
  taskName: string;
  /** 任务类型 */
  taskType: string;
  /** 任务状态 */
  status: string;
  /** 任务进度 */
  progress: number;
  /** 优先级 */
  priority: string;
  /** 开始时间 */
  startTime: string;
  /** 结束时间 */
  endTime: string;
  /** 负责人 */
  assignee: string;
  /** 任务描述 */
  description: string;
  /** 备注 */
  remark: string;
  /** 创建时间 */
  createTime: string;
  /** 更新时间 */
  updateTime: string;
  /** 创建者 */
  createBy: string;
  /** 更新者 */
  updateBy: string;
  /** 子任务列表 */
  children?: Task[];
}

export interface TaskTreeVo {
  /** 任务ID */
  taskId: number;
  /** 父任务ID */
  parentId: number;
  /** 任务名称 */
  taskName: string;
  /** 任务类型 */
  taskType: string;
  /** 任务状态 */
  status: string;
  /** 任务进度 */
  progress: number;
  /** 优先级 */
  priority: string;
  /** 开始时间 */
  startTime: string;
  /** 结束时间 */
  endTime: string;
  /** 负责人 */
  assignee: string;
  /** 任务描述 */
  description: string;
  /** 备注 */
  remark: string;
  /** 创建时间 */
  createTime: string;
  /** 子任务列表 */
  children?: TaskTreeVo[];
}

export interface TaskQuery {
  /** 任务名称 */
  taskName?: string;
  /** 任务类型 */
  taskType?: string;
  /** 任务状态 */
  status?: string;
  /** 优先级 */
  priority?: string;
  /** 负责人 */
  assignee?: string;
  /** 开始时间范围 */
  startTime?: string[];
  /** 结束时间范围 */
  endTime?: string[];
}

export interface TaskStatusUpdate {
  /** 任务ID */
  taskId: number;
  /** 任务状态 */
  taskStatus: string;
}

export interface TaskProgressUpdate {
  /** 任务ID */
  taskId: number;
  /** 任务进度 */
  taskProgress: number;
}