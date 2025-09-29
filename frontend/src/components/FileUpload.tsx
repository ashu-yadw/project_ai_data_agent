import React, { useState } from 'react';
import './FileUpload.css';
import axios from 'axios';

type UploadData = {
    filename: string;
    shape: number[];
    columns: string[];
};

const FileUpload: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [uploadData, setUploadData] = useState<UploadData | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        const formData = new FormData();
        formData.append('file', file);
        try {
            const res = await axios.post('http://localhost:8000/upload_excel/', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setUploadData(res.data);
        } catch (error) {
            alert("Upload failed: " + error);
        }
    };

    return (
        <div>
            <input type="file" accept=".xlsx,.xls" onChange={handleChange} />
            <button onClick={handleUpload}>Upload Excel</button>
            {uploadData &&
                <div>
                    <p>File: {uploadData.filename}</p>
                    <p>Shape: {uploadData.shape.join(' x ')}</p>
                    <p>Columns: {uploadData.columns.join(', ')}</p>
                </div>
            }
        </div>
    );
};

export default FileUpload;
