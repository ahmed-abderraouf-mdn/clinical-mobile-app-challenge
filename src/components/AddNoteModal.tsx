import React from "react";
import { Modal } from "react-native";
import { ClinicalNoteType } from "../data";

interface Props {
  visible: boolean;
  onClose: () => void;
  patientId: string;
  noteTypes: ClinicalNoteType[];
}

const AddNoteModal: React.FC<Props> = ({
  visible,
  onClose,
  patientId,
  noteTypes,
}) => {
  const handleAddNote = () => {};

  return <Modal visible={visible} animationType="slide"></Modal>;
};
export default AddNoteModal;
