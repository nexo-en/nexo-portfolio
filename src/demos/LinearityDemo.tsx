import { ArrowRight, GripVertical, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';
import { useState, type DragEvent, type FormEvent } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import styles from './LinearityDemo.module.scss';

type ColumnId = 'backlog' | 'progress' | 'review' | 'done';
type Priority = 'urgent' | 'high' | 'medium' | 'low';

interface TaskCard {
  id: string;
  code: string;
  title: string;
  column: ColumnId;
  priority: Priority;
  tag: string;
}

const COLUMNS: { id: ColumnId; label: string }[] = [
  { id: 'backlog', label: 'Backlog' },
  { id: 'progress', label: 'In Progress' },
  { id: 'review', label: 'In Review' },
  { id: 'done', label: 'Done' },
];

const INITIAL_TASKS: TaskCard[] = [
  { id: '1', code: 'NX-101', title: 'Implement strict TypeScript API client layer', column: 'done', priority: 'high', tag: 'API' },
  { id: '2', code: 'NX-102', title: 'Build modular SCSS design tokens & dark mode', column: 'done', priority: 'medium', tag: 'UI' },
  { id: '3', code: 'NX-103', title: 'Optimize LCP hero assets & font preloading', column: 'review', priority: 'urgent', tag: 'Perf' },
  { id: '4', code: 'NX-104', title: 'Integrate GTM dataLayer & UTM click-ID persistence', column: 'progress', priority: 'high', tag: 'Analytics' },
  { id: '5', code: 'NX-105', title: 'Add interactive CSV export to billing ledger', column: 'progress', priority: 'medium', tag: 'Frontend' },
  { id: '6', code: 'NX-106', title: 'Set up Playwright smoke tests for checkout flow', column: 'backlog', priority: 'low', tag: 'QA' },
];

export function LinearityDemo() {
  const [tasks, setTasks, resetTasks] = useLocalStorage<TaskCard[]>('nexo-linearity-tasks-v1', INITIAL_TASKS);
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<'all' | Priority>('all');
  const [newTitle, setNewTitle] = useState('');
  const [newPriority, setNewPriority] = useState<Priority>('medium');
  const [newTag, setNewTag] = useState('Frontend');
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [overColumn, setOverColumn] = useState<ColumnId | null>(null);

  const visibleTasks = tasks.filter((task) => {
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      task.title.toLowerCase().includes(q) ||
      task.code.toLowerCase().includes(q) ||
      task.tag.toLowerCase().includes(q);
    return matchesPriority && matchesSearch;
  });

  const handleAddTask = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const nextNum = 101 + tasks.length;
    const created: TaskCard = {
      id: `${Date.now()}`,
      code: `NX-${nextNum}`,
      title: newTitle.trim(),
      column: 'backlog',
      priority: newPriority,
      tag: newTag,
    };
    setTasks((prev) => [created, ...prev]);
    setNewTitle('');
  };

  const moveTask = (id: string, target: ColumnId) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, column: target } : t)));
  };

  const cycleNextColumn = (task: TaskCard) => {
    const idx = COLUMNS.findIndex((c) => c.id === task.column);
    const nextCol = COLUMNS[(idx + 1) % COLUMNS.length].id;
    moveTask(task.id, nextCol);
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const onDragStart = (e: DragEvent, id: string) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const onDrop = (e: DragEvent, column: ColumnId) => {
    e.preventDefault();
    if (draggedId) {
      moveTask(draggedId, column);
    }
    setDraggedId(null);
    setOverColumn(null);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <span className={styles.badge}>LINEARITY · SPRINT WORKSPACE</span>
          <h1 className={styles.title}>Engineering Kanban Board</h1>
        </div>

        <button type="button" className={styles.resetBtn} onClick={resetTasks}>
          <RotateCcw size={14} />
          <span>Reset Demo</span>
        </button>
      </div>

      <div className={styles.toolbar}>
        <form onSubmit={handleAddTask} className={styles.createForm}>
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="New sprint issue title..."
            className={styles.titleInput}
          />
          <select value={newPriority} onChange={(e) => setNewPriority(e.target.value as Priority)}>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <select value={newTag} onChange={(e) => setNewTag(e.target.value)}>
            <option value="Frontend">Frontend</option>
            <option value="API">API</option>
            <option value="UI">UI</option>
            <option value="Perf">Perf</option>
            <option value="QA">QA</option>
          </select>
          <button type="submit" className={styles.addBtn}>
            <Plus size={15} />
            <span>Add Issue</span>
          </button>
        </form>

        <div className={styles.filters}>
          <label className={styles.searchBox}>
            <Search size={14} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter issues..."
            />
          </label>

          <div className={styles.priorityPills}>
            {(['all', 'urgent', 'high', 'medium', 'low'] as const).map((pr) => (
              <button
                key={pr}
                type="button"
                className={`${styles.pill} ${priorityFilter === pr ? styles.pillActive : ''}`}
                onClick={() => setPriorityFilter(pr)}
              >
                {pr}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.board}>
        {COLUMNS.map((col) => {
          const colTasks = visibleTasks.filter((t) => t.column === col.id);
          const isOver = overColumn === col.id;
          return (
            <section
              key={col.id}
              className={`${styles.column} ${isOver ? styles.columnOver : ''}`}
              onDragOver={(e) => {
                e.preventDefault();
                setOverColumn(col.id);
              }}
              onDragLeave={() => setOverColumn(null)}
              onDrop={(e) => onDrop(e, col.id)}
            >
              <header className={styles.colHeader}>
                <span>{col.label}</span>
                <span className={styles.colCount}>{colTasks.length}</span>
              </header>

              <div className={styles.cardList}>
                {colTasks.map((task) => (
                  <article
                    key={task.id}
                    draggable
                    onDragStart={(e) => onDragStart(e, task.id)}
                    onDragEnd={() => {
                      setDraggedId(null);
                      setOverColumn(null);
                    }}
                    className={`${styles.card} ${draggedId === task.id ? styles.cardDragging : ''}`}
                  >
                    <div className={styles.cardTop}>
                      <span className={styles.code}>
                        <GripVertical size={13} />
                        {task.code}
                      </span>
                      <span className={`${styles.priority} ${styles[`pr_${task.priority}`]}`}>
                        {task.priority}
                      </span>
                    </div>

                    <p className={styles.cardTitle}>{task.title}</p>

                    <div className={styles.cardFooter}>
                      <span className={styles.tag}>{task.tag}</span>
                      <div className={styles.cardActions}>
                        <button
                          type="button"
                          title="Move to next column"
                          className={styles.iconBtn}
                          onClick={() => cycleNextColumn(task)}
                        >
                          <ArrowRight size={13} />
                        </button>
                        <button
                          type="button"
                          title="Delete issue"
                          className={styles.iconBtn}
                          onClick={() => deleteTask(task.id)}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
