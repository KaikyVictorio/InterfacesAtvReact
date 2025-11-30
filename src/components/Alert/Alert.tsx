interface AlertProps {
  message: string;
  type?: "success" | "error" | "warning";
}

export const Alert = ({ message, type = "success" }: AlertProps) => {
  const colors = {
    success: "#4caf50",
    error: "#f44336",
    warning: "#ff9800",
  };

  return (
    <div style={{ background: colors[type], padding: 10, color: "#fff", marginBottom: 10 }}>
      {message}
    </div>
  );
};
