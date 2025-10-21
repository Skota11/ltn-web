import { useEffect, useState } from "preact/hooks";

export default function Status(props: { password: string }) {
  const [status, setStatus] = useState<string>("取得中...");
  useEffect(() => {
    const fetchStatus = async () => {
      const response = await fetch("/api/get-status", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password: props.password }),
      });
      if (response.ok) {
        const data = await response.json();
        if (data === 1) {
          setStatus("ポートは開放されています");
        } else {
          setStatus("ポートは閉じています");
        }
      } else {
        setStatus("ステータスの取得に失敗しました");
      }
    };
    fetchStatus();
  }, []);
  return (
    <div>
      {status}
    </div>
  );
}
