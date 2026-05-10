from fastapi import APIRouter, UploadFile, File, Depends
from app.schemas import schemas
from app.services.erp import smart_erp

router = APIRouter()

@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    content = await file.read()
    file_type = "csv" if file.filename.endswith(".csv") else "xlsx"
    data = smart_erp.process_file(content, file_type)
    return {"data": data}

@router.post("/command")
def execute_command(command_in: schemas.ERPCommand):
    result = smart_erp.execute_command(command_in.data, command_in.command)
    return result
