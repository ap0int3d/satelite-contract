/**
 * Shape of a module's `manifest.json` (contract §2.1). The field names are those
 * of the JSON file, hence snake_case.
 */

export interface DeclaredPermission {
  resource_type: string;
  action: string;
  label_key: string;
  /** Name of a scope shape declared in `scope_types`. Omitted for always-global permissions. */
  scope_type?: string;
}

export interface ScopeType {
  type: string;
  label_key: string;
  value_shape: 'id_list' | 'string_value';
  /** `item_choice` *(from 2.8)*: one row per served value, each with a level among `choices` (contract §4.3). */
  selector: 'flat_list' | 'tree' | 'free_text' | 'item_choice';
  /** *(from 2.8)* The levels of an `item_choice` scope, in the order shown; required for it and only for it. */
  choices?: ScopeChoice[];
}

/** A level an administrator may give to an item of an `item_choice` scope (contract §4.3). */
export interface ScopeChoice {
  /** Never contains a colon: a stored value reads `<choice>:<item value>`. */
  value: string;
  label_key: string;
}

export interface CredentialField {
  type: 'string' | 'integer' | 'boolean' | 'enum' | 'certificate_pem' | 'private_key_pem';
  /** Allowed values, required for `enum`. */
  values?: { value: string; label_key: string }[];
  default?: unknown;
  /** `true`: stored in the secret manager, write-only, never returned to any UI or API. */
  secret: boolean;
  label_key: string;
  help_key?: string;
  widget?: 'single_line' | 'multiline' | 'password' | 'file';
  required?: boolean;
  /** Where this field sits in the rendered form, lowest first (contract §5.1). */
  order: number;
  /**
   * Shows this field only while another field of the same schema currently holds one of
   * `equals` (contract §5.1) — e.g. a "custom" option on an `enum` field unlocking a field
   * to type a value into. The referenced field must exist in the same `credential_schema`
   * and come before this one in declaration order. A hidden field's value is never sent.
   */
  visible_when?: { field: string; equals: [string, ...string[]] };
}

export interface RequiredConnectionType {
  type: string;
  label_key: string;
  optional?: boolean;
  credential_schema: Record<string, CredentialField>;
}

/** What a module suggests about deploying its backend: hints for the administrator, nothing binding. */
export interface BackendHints {
  /** Port the backend listens on by default. */
  default_port: number;
  /** Container image reference, when the author publishes one. Informative. */
  image?: string;
}

export interface SearchCapability {
  entity_type: string;
  label_key: string;
  /** A `${resource_type}:${action}` pair from this module's own `declared_permissions`. */
  permission: string;
}

/**
 * An action an administrator may put under the approval workflow (contract 2.4, §4.8). The three
 * permissions are `${resource_type}:${action}` pairs from this module's own `declared_permissions`.
 */
export interface ApprovableAction {
  /** Stable name of the action, e.g. `zone_apply`: approval rules and requests refer to it. */
  code: string;
  label_key: string;
  /** Performs the action, e.g. `zone:apply`. */
  apply_permission: string;
  /** Approves or rejects a request for it, e.g. `zone:approve`. */
  approve_permission: string;
  /** Applies without approval, e.g. `zone:apply_without_approval`. */
  bypass_permission: string;
}

export interface ScheduledTaskDeclaration {
  code: string;
  label_key: string;
  /** ISO 8601 duration, e.g. `PT15M`. Fixed by the module. */
  frequency: string;
  /** Always under `/internal/tasks/`. */
  endpoint: string;
  requires_connection_types?: string[];
}

export interface ModuleManifest {
  /** Stable unique identifier; namespaces permissions, audit codes and translation keys. */
  code: string;
  /** Plain-text display name, the fallback whenever translations are unavailable. */
  name: string;
  name_key?: string;
  version: string;
  contract_version: string;
  schema_version: number;
  menu_entry: { label_key: string; icon: string };
  /** Must include `en-US`, the reference language. */
  supported_languages: string[];
  declared_permissions: DeclaredPermission[];
  scope_types?: ScopeType[];
  /**
   * Entity types this module exposes to cross-module search (contract §3.7), and the permission
   * each requires. Absent or empty: the module does not answer `GET /api/modules/<code>/search`.
   */
  search_capabilities?: SearchCapability[];
  /**
   * Actions an administrator may put under the approval workflow (contract 2.4, §4.8). Absent or
   * empty: the module takes no part in the workflow.
   */
  approvable_actions?: ApprovableAction[];
  required_connection_types?: RequiredConnectionType[];
  scheduled_tasks?: ScheduledTaskDeclaration[];
  /**
   * Present when the module has a backend of its own (contract §1.0); absent for a module that
   * is an interface alone. The address is never here: the administrator registers it.
   */
  backend?: BackendHints;
  repository_url?: string;
  translation_contribution_url?: string;
}
