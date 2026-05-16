import { useState } from "react";

export default function Toast({ message, type = "success" }) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className={`alert alert-${type} alert-dismissible fade show`} role="alert">
      {message}
      <button type="button" className="btn-close" onClick={() => setVisible(false)}></button>
    </div>
  );
}