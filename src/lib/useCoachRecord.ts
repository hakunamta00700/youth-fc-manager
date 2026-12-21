import { useEffect, useState } from "react";

const prefix = "youthfc:coach:";

// Shared demo accounts must not publish edits to other visitors.
export function clearCoachRecords() {
  try {
    for (const key of Object.keys(sessionStorage)) {
      if (key.startsWith(prefix)) sessionStorage.removeItem(key);
    }
  } catch {
    // Storage may be disabled in this browser.
  }
}

export function useCoachRecord<T>(key: string, initial: T) {
  const [record, setRecord] = useState(initial);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setMessage("");
    try {
      const saved = sessionStorage.getItem(prefix + key);
      setRecord(saved ? JSON.parse(saved) : initial);
    } catch {
      setRecord(initial);
    }
  }, [key, initial]);

  function save() {
    try {
      sessionStorage.setItem(prefix + key, JSON.stringify(record));
      setMessage("이 탭에 저장됨 · 로그아웃 시 삭제");
    } catch {
      setMessage("저장하지 못했습니다. 브라우저 저장 설정을 확인하세요.");
    }
  }

  function update(next: T) {
    setRecord(next);
    setMessage("");
  }

  return { record, update, save, message };
}
