import type { Task, TaskTreeVo, TaskQuery, TaskStatusUpdate, TaskProgressUpdate } from './model';
import type { ID, IDS, PageQuery, PageResult } from '#/api/common';

import { commonExport } from '#/api/helper';
import { requestClient } from '#/api/request';

enum Api {
  taskList = '/personal/task/list',
  taskTree = '/personal/task/tree',
  taskExport = '/personal/task/export',
  taskChangeStatus = '/personal/task/{taskId}/status',
  taskUpdateProgress = '/personal/task/{taskId}/progress',
  root = '/personal/task',
}

/**
 * 查询任务分页列表
 * @param params 搜索条件
 * @returns 分页列表
 */
export function taskList(params?: PageQuery & TaskQuery) {
  return requestClient.get<PageResult<Task>>(Api.taskList, { params });
}

/**
 * 查询任务树形结构
 * @param params 搜索条件
 * @returns 树形结构列表
 */
export function taskTree(params?: TaskQuery) {
  return requestClient.get<TaskTreeVo[]>(Api.taskTree, { params });
}

/**
 * 导出任务信息
 * @param data 查询参数
 * @returns blob
 */
export function taskExport(data: TaskQuery) {
  return commonExport(Api.taskExport, data);
}

/**
 * 查询任务详细信息
 * @param taskId 任务ID
 * @returns 任务信息
 */
export function taskInfo(taskId: ID) {
  return requestClient.get<Task>(`${Api.root}/${taskId}`);
}

/**
 * 新增任务
 * @param data 任务信息
 * @returns 结果
 */
export function taskAdd(data: Partial<Task>) {
  return requestClient.post(Api.root, data);
}

/**
 * 修改任务
 * @param data 任务信息
 * @returns 结果
 */
export function taskUpdate(data: Partial<Task>) {
  return requestClient.put(Api.root, data);
}

/**
 * 修改任务状态
 * @param data 任务状态信息
 * @returns 结果
 */
export function taskChangeStatus(data: TaskStatusUpdate) {
  const url = Api.taskChangeStatus.replace('{taskId}', String(data.taskId));
  return requestClient.put(`${url}?taskStatus=${data.taskStatus}`);
}

/**
 * 更新任务进度
 * @param data 任务进度信息
 * @returns 结果
 */
export function taskUpdateProgress(data: TaskProgressUpdate) {
  const url = Api.taskUpdateProgress.replace('{taskId}', String(data.taskId));
  return requestClient.put(`${url}?taskProgress=${data.taskProgress}`);
}

/**
 * 删除任务
 * @param taskIds 任务ID数组
 * @returns 结果
 */
export function taskRemove(taskIds: IDS) {
  return requestClient.delete(`${Api.root}/${taskIds}`);
}