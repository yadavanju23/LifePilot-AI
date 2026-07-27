from pydantic import BaseModel


class TaskCreate(BaseModel):
    title: str
    priority: str
    status: str
    assignee: str


class TaskResponse(TaskCreate):
    id: int

    class Config:
        from_attributes = True