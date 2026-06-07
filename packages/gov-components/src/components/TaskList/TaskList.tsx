import { sanitizeHref } from '../../utils/sanitizeHref';

export type TaskStatus = 'completed' | 'in-progress' | 'not-started' | 'cannot-start';

export interface Task {
  id: string;
  label: string;
  status: TaskStatus;
  href?: string;
  hint?: string;
}

export interface TaskListProps {
  tasks: Task[];
  heading?: string;
  showProgress?: boolean;
  className?: string;
}

export function TaskList({ tasks, heading, showProgress, className }: TaskListProps) {
  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  return (
    <div className={['usa-task-list', className].filter(Boolean).join(' ')}>
      {heading && <h2 className="usa-task-list__heading">{heading}</h2>}
      {showProgress && (
        <p className="usa-task-list__progress" aria-live="polite">
          {completedCount} of {tasks.length} tasks completed
        </p>
      )}
      <ol className="usa-task-list__list">
        {tasks.map((task) => {
          const canNavigate = task.status !== 'cannot-start' && task.href;
          return (
            <li
              key={task.id}
              className={['usa-task-list__item', `usa-task-list__item--${task.status}`]
                .filter(Boolean)
                .join(' ')}
            >
              <div className="usa-task-list__item-header">
                {canNavigate ? (
                  <a href={sanitizeHref(task.href!)} className="usa-task-list__link">
                    {task.label}
                  </a>
                ) : (
                  <span className="usa-task-list__label">{task.label}</span>
                )}
                <span className="usa-task-list__status">
                  <span className="usa-sr-only">Status: </span>
                  {task.status.replace('-', ' ')}
                </span>
              </div>
              {task.hint && (
                <p className="usa-task-list__hint">{task.hint}</p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
