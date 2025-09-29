from fastapi import APIRouter, UploadFile, File, HTTPException
import pandas as pd
import io

router = APIRouter()

@router.post("/upload_excel/")
async def upload_excel(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        # Handle dirty or unnamed columns robustly
        df = pd.read_excel(io.BytesIO(contents), header=None)
        # Replace missing/unamed columns
        df.columns = [f'Column-{i}' if not isinstance(c, str) else c for i, c in enumerate(df.columns)]
        # Analyze, clean or summarize as needed here
        shape = df.shape
        return {
            "filename": file.filename,
            "shape": shape,
            "columns": df.columns.tolist(),
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
