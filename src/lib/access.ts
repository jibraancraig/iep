// src/lib/access.ts

export const ACCESS = {
    CURRENT_CODE: "KOEA-0226",

    // localStorage key
    STORAGE_KEY: "iep_tool_unlocked_v1"
  } as const;
  
  export function isExpired() {
    return false;
  }
  
  export function normalizeCode(input: string) {
    return input.trim().toUpperCase();
  }
  
  export function isValidCode(input: string) {
    return normalizeCode(input) === ACCESS.CURRENT_CODE;
  }
  