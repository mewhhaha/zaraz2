import { Just, Nothing, maybe } from "@mewhhaha/typeclasses/maybe";
import { lift } from "@mewhhaha/typeclasses/prelude";
import { nonEmptyTextField } from "./form-fields";

type TaskEventBase = {
  id: string;
  clientId: string;
  seq: number;
  ts: number;
};

export type TaskEvent = TaskEventBase &
  (
    | { type: "task.add"; taskId: string; text: string }
    | { type: "task.done"; taskId?: string }
    | { type: "task.cycle" }
    | { type: "task.completed.set"; count: number }
  );

export const parseTaskEvent = (formData: FormData): TaskEvent | undefined => {
  const field = (name: string) => nonEmptyTextField(formData, name);
  const numberField = (name: string) =>
    field(name)
      .map(Number)
      .bind((value) =>
        Number.isFinite(value) ? Just(value) : Nothing<number>(),
      );

  const base = lift(
    (id, clientId, seq, ts): TaskEventBase => ({ id, clientId, seq, ts }),
    field("event_id"),
    field("event_client_id"),
    numberField("event_seq"),
    numberField("event_ts"),
  );

  const event = base.bind((base) => {
    switch (formData.get("event_type")) {
      case "task.add":
        return lift(
          (taskId, text): TaskEvent => ({
            ...base,
            type: "task.add",
            taskId,
            text,
          }),
          field("event_task_id"),
          field("event_text"),
        );
      case "task.done":
        return Just<TaskEvent>({
          ...base,
          type: "task.done",
          ...maybe(
            {},
            (taskId): { taskId?: string } => ({ taskId }),
            field("event_task_id"),
          ),
        });
      case "task.cycle":
        return Just<TaskEvent>({ ...base, type: "task.cycle" });
      case "task.completed.set":
        return numberField("event_count").map((count): TaskEvent => ({
          ...base,
          type: "task.completed.set",
          count,
        }));
      default:
        return Nothing<TaskEvent>();
    }
  });

  return maybe(undefined, (value): TaskEvent | undefined => value, event);
};

export const createFallbackTaskEvent = (
  intent: string | null,
  another: string | null,
  id: string | null,
): TaskEvent | undefined => {
  const clientId = "server-form";
  const seq = Date.now() * 1000;
  const base = { id: `${clientId}:${seq}`, clientId, seq, ts: Date.now() };

  if (intent === "another" && another) {
    return {
      ...base,
      type: "task.add",
      taskId: crypto.randomUUID(),
      text: another,
    };
  }

  if (intent === "done") {
    return { ...base, type: "task.done", ...(id ? { taskId: id } : {}) };
  }

  if (intent === "cycle") {
    return { ...base, type: "task.cycle" };
  }
};
