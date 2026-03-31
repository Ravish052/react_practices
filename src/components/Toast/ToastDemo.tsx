import React, { useState } from "react";

type Toast = {
  id: String;
  message: String;
  type: "success" | "error" | "warning" | "info";
  duration?: number;
};

const ToastDemo = () => {
  const [toast, setToast] = useState<Toast | null>(null);
};

export default ToastDemo;
