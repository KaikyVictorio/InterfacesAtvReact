import { useState } from "react";
import { Button } from "./components/Button/Button";
import { Card } from "./components/Card/Card";
import { TextInput } from "./components/TextInput/TextInput";
import { Modal } from "./components/Modal/Modal";
import { Alert } from "./components/Alert/Alert";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [text, setText] = useState("");

  return (
    <div style={{ padding: 20 }}>
      <Alert message="Projeto React + TS" />

      <TextInput label="Digite algo:" value={text} onChange={setText} />

      <Card title="Exemplo" content={text} />

      <Button label="Abrir modal" onClick={() => setModalOpen(true)} />

      <Modal visible={modalOpen} title="Meu Modal" onClose={() => setModalOpen(false)}>
        Conteúdo do modal!
      </Modal>
    </div>
  );
}
