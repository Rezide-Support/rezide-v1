import React, { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

interface ImageUploadFormProps {
  onSubmit: (file: File) => void;
}

const ImageUploadForm: React.FC<ImageUploadFormProps> = ({ onSubmit }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (selectedFile) {
      onSubmit(selectedFile);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input type="file" accept="image/*" onChange={handleFileChange} />
      {/* <Button type="submit">Upload</Button> */}
    </form>
  );
};

export default ImageUploadForm;
