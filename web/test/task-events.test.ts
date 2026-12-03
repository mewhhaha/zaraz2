import { describe, expect, it } from "vitest";
import { parseTaskEvent } from "../app/helpers/task-events";

const eventForm = (type: string) => {
  const form = new FormData();
  form.set("event_type", type);
  form.set("event_id", "client:1");
  form.set("event_client_id", "client");
  form.set("event_seq", "1");
  form.set("event_ts", "100");
  return form;
};

describe("task event input", () => {
  it("keeps an omitted task ID valid for older completion events", () => {
    expect(parseTaskEvent(eventForm("task.done"))).toEqual({
      id: "client:1",
      clientId: "client",
      seq: 1,
      ts: 100,
      type: "task.done",
    });
  });

  it("requires textual task fields and finite numbers", () => {
    const form = eventForm("task.add");
    form.set("event_task_id", "task-1");
    form.set("event_text", new Blob(["Buy groceries"]), "task.txt");
    expect(parseTaskEvent(form)).toBeUndefined();

    form.set("event_text", "Buy groceries");
    expect(parseTaskEvent(form)).toMatchObject({
      type: "task.add",
      taskId: "task-1",
      text: "Buy groceries",
    });

    form.set("event_seq", "Infinity");
    expect(parseTaskEvent(form)).toBeUndefined();
  });
});
