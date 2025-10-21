import { useState } from "preact/hooks";
import { Button } from "../components/Button.tsx";

interface CounterProps {
  password: string;
}

export default function Counter(props: CounterProps) {
  const [isLoading, setIsLoading] = useState(false);
  const handleOpen = async () => {
    setIsLoading(true);
    const response = await fetch("/api/close-port", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ password: props.password }),
    }).then((res) => res.json());
    console.log(response);
    setIsLoading(false);
    if (response.ok) {
      alert("ポートを閉じました！");
      window.location.reload();
    } else {
      alert("ポートを閉じれませんでした。");
      window.location.reload();
    }
  };
  return (
    <div class="flex gap-8 py-6">
      <Button
        onClick={() => {
          handleOpen();
        }}
      >
        {isLoading ? "Loading..." : "ポートを閉じる"}
      </Button>
    </div>
  );
}
