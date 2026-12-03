import { Just, Nothing } from "@mewhhaha/typeclasses/maybe";

export function textField(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? Just(value) : Nothing<string>();
}

export function nonEmptyTextField(form: FormData, name: string) {
  return textField(form, name).bind((value) =>
    value === "" ? Nothing<string>() : Just(value),
  );
}
