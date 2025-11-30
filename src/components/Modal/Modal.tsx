import React from "react";

interface ModalProps {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export const Modal = ({ visible, title, onClose, children }: ModalProps) => {
  if (!visible) return null;

  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "#0005" }}>
      <div style={{ background: "#fff", margin: "100px auto", padding: 20, width: 300 }}>
        <h3>{title}</h3>
        {children}
        <button onClick={onClose}>Fechar</button>
      </div>
    </div>
  );
};
