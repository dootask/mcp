/* eslint-disable @typescript-eslint/no-explicit-any */

export const PROJECT_FIELD_TYPES = [
  'text',
  'textarea',
  'number',
  'select',
  'multi_select',
  'date',
  'user',
  'checkbox',
  'url',
] as const;

export type ProjectFieldType = (typeof PROJECT_FIELD_TYPES)[number];

export interface FieldOptionInput {
  id?: string;
  label: string;
  color?: string;
}

export interface ProjectFieldDef {
  id: number;
  project_id: number;
  scope?: string;
  name: string;
  type: string;
  description?: string | null;
  config?: Record<string, any>;
  default_value?: unknown;
  is_required?: boolean | number;
  show_in_card?: boolean | number;
  show_in_table?: boolean | number;
  enabled?: boolean | number;
  readonly?: boolean | number;
}

export interface TaskCustomFieldDetail {
  field_id: number;
  name: string;
  type: string;
  scope?: string;
  value: unknown;
  display: string;
}

export function toBoolFlag(value: unknown): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value !== 0;
  if (typeof value === 'string') {
    const s = value.trim().toLowerCase();
    return s === '1' || s === 'true' || s === 'yes';
  }
  return false;
}

export function normalizeFieldOptions(
  options: Array<string | FieldOptionInput>,
): FieldOptionInput[] {
  const result: FieldOptionInput[] = [];
  for (const item of options) {
    if (typeof item === 'string') {
      const label = item.trim();
      if (label) {
        result.push({ label });
      }
      continue;
    }
    if (item && typeof item === 'object') {
      const label = String(item.label || '').trim();
      if (!label) continue;
      const entry: FieldOptionInput = { label };
      if (item.id && String(item.id).trim()) {
        entry.id = String(item.id).trim();
      }
      if (item.color && String(item.color).trim()) {
        entry.color = String(item.color).trim();
      }
      result.push(entry);
    }
  }
  return result;
}

export function mergeAddedFieldOptions(
  existingRaw: unknown,
  added: Array<string | FieldOptionInput>,
): FieldOptionInput[] {
  const existing: FieldOptionInput[] = Array.isArray(existingRaw)
    ? existingRaw
      .filter((o: any) => o && typeof o === 'object' && typeof o.label === 'string' && o.label.trim())
      .map((o: any) => ({
        ...(o.id ? { id: String(o.id) } : {}),
        label: String(o.label).trim(),
        ...(o.color ? { color: String(o.color) } : {}),
      }))
    : [];

  const seen = new Set(existing.map((o) => o.label.toLowerCase()));
  for (const opt of normalizeFieldOptions(added)) {
    const key = opt.label.toLowerCase();
    if (!seen.has(key)) {
      existing.push(opt);
      seen.add(key);
    }
  }
  return existing;
}

function lookupOptionLabel(config: Record<string, any> | undefined, optId: string): string {
  const options = Array.isArray(config?.options) ? config.options : [];
  const found = options.find((o: any) => o && String(o.id) === optId);
  return found && typeof found.label === 'string' && found.label ? found.label : optId;
}

export function formatFieldValueDisplay(field: ProjectFieldDef, rawValue: unknown): string {
  switch (field.type) {
    case 'checkbox':
      return toBoolFlag(rawValue) ? '是' : '否';
    case 'number': {
      const numStr = String(rawValue);
      const unit = typeof field.config?.unit === 'string' ? field.config.unit.trim() : '';
      if (!unit) return numStr;
      return field.config?.unit_position === 'prefix' ? `${unit}${numStr}` : `${numStr} ${unit}`;
    }
    case 'select':
      return lookupOptionLabel(field.config, String(rawValue));
    case 'multi_select': {
      const arr = Array.isArray(rawValue) ? rawValue : [rawValue];
      return arr.map((item) => lookupOptionLabel(field.config, String(item))).join('、');
    }
    case 'user': {
      const arr = Array.isArray(rawValue) ? rawValue : [rawValue];
      return arr.map((uid) => `#${uid}`).join('、');
    }
    default:
      return String(rawValue);
  }
}

export function buildTaskCustomFieldsDetail(
  fields: ProjectFieldDef[],
  customFields: Record<string, unknown> | undefined | null,
): TaskCustomFieldDetail[] {
  if (!customFields || typeof customFields !== 'object' || Array.isArray(customFields)) {
    return [];
  }
  const details: TaskCustomFieldDetail[] = [];
  for (const field of fields) {
    const raw = customFields[String(field.id)];
    if (raw === undefined || raw === null) continue;
    details.push({
      field_id: field.id,
      name: field.name,
      type: field.type,
      ...(field.scope ? { scope: field.scope } : {}),
      value: raw,
      display: formatFieldValueDisplay(field, raw),
    });
  }
  return details;
}
