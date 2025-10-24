// --------------------------------------------
// 型定義
// --------------------------------------------
type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};

type CreateTodoInput = {
  title: string;
};

type UpdateTodoInput = {
  id: string;
  title?: string;
  completed?: boolean;
};

// --------------------------------------------
// 疑似データ
// --------------------------------------------
let todos: Todo[] = [
  {
    id: "1",
    title: "買い物に行く",
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "TypeScriptの勉強",
    completed: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// --------------------------------------------
// 共通ヘルパー
// --------------------------------------------
const simulateNetwork = (delay = 400) =>
  new Promise((resolve) => {
    setTimeout(resolve, delay);
  });

const randomFail = () => Math.random() < 0.2; // 20%で失敗

// --------------------------------------------
// APIモック
// --------------------------------------------
export const todoApi = {
  /** 一覧取得 */
  async list(): Promise<Todo[]> {
    await simulateNetwork();
    if (randomFail()) throw new Error("一覧の取得に失敗しました");
    return todos;
  },

  /** 詳細取得 */
  async get(id: string): Promise<Todo> {
    await simulateNetwork();
    const todo = todos.find((t) => t.id === id);
    if (!todo) throw new Error("Todoが見つかりません");
    if (randomFail()) throw new Error("詳細の取得に失敗しました");
    return todo;
  },

  /** 作成 */
  async create(input: CreateTodoInput): Promise<Todo> {
    await simulateNetwork();
    if (randomFail()) throw new Error("作成に失敗しました");
    const newTodo: Todo = {
      id: String(Date.now()),
      title: input.title,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    todos.push(newTodo);
    return newTodo;
  },

  /** 更新 */
  async update(input: UpdateTodoInput): Promise<Todo> {
    await simulateNetwork();
    const index = todos.findIndex((t) => t.id === input.id);
    if (index === -1) throw new Error("Todoが見つかりません");
    if (randomFail()) throw new Error("更新に失敗しました");

    const updated = {
      ...todos[index],
      ...input,
      updatedAt: new Date().toISOString(),
    };
    todos[index] = updated;
    return updated;
  },

  /** 削除 */
  async delete(id: string): Promise<{ success: boolean }> {
    await simulateNetwork();
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) throw new Error("Todoが見つかりません");
    if (randomFail()) throw new Error("削除に失敗しました");

    todos.splice(index, 1);
    return { success: true };
  },
};
