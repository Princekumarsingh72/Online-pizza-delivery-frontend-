import React from "react";
import { Modal } from "antd";
import ProductForm from "./ProductForm";
const AddProduct = ({ isModalOpen, setIsModalOpen }) => {
  const handleCancel = () => {
    setIsModalOpen({ ...isModalOpen, isAdd: false });
  };
  return (
    <Modal
      title="Add Product"
      open={isModalOpen?.isAdd}
      onCancel={handleCancel}
      footer={null}
    >
      <ProductForm />
    </Modal>
  );
};
export default AddProduct;
