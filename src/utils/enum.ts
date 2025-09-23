export function toEnumValue<E extends Record<string, string>>(
    enumObj: E,
    value: string
): E[keyof E] | null {
    if (Object.values(enumObj).includes(value as E[keyof E])) {
        return value as E[keyof E];
    }
    return null;
}