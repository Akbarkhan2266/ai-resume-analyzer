import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

interface FileUploaderProps {
  onFileSelect?: (file: File | null) => void;
}

const FileUploader = ({ onFileSelect }: FileUploaderProps) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0] || null;
    onFileSelect?.(selectedFile);
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    onDrop,
    multiple: false,
    accept: { 'application/pdf': ['.pdf'] },
    maxSize: 20 * 1024 * 1024,
  });

  const selectedFile = acceptedFiles[0] || null;

  return (
    <div className="w-full gradient-border">
      <div {...getRootProps()} className="p-6">
        <input {...getInputProps()} />

        <div className="space-y-4 cursor-pointer">
          <div className="mx-auto w-16 h-16 flex items-center justify-center">
            <img
              src="/icons/info.svg"
              alt="upload"
              className="size-20"
            />
          </div>

          {selectedFile ? (
            <div>
              <p className="text-center font-semibold">{selectedFile.name}</p>
            </div>
          ) : (
            <div>
              <p className="text-lg text-gray-500 text-center">
                <span className="font-semibold">Click to upload</span> or Drag and Drop
              </p>
              <p className="text-lg text-gray-500 text-center">
                PDF (max 20 MB)
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FileUploader;

