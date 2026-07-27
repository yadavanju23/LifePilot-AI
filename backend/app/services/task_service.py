from app.models.task import Task
from app.repositories.task_repository import TaskRepository


class TaskService:

    @staticmethod
    def get_tasks(db):
        return TaskRepository.get_all(db)

    @staticmethod
    def get_task(db, task_id):
        return TaskRepository.get_by_id(db, task_id)

    @staticmethod
    def create_task(db, data):

        task = Task(
            title=data.title,
            priority=data.priority,
            status=data.status,
            assignee=data.assignee
        )

        return TaskRepository.create(db, task)

    @staticmethod
    def update_task(db, task_id, data):

        task = TaskRepository.get_by_id(db, task_id)

        if not task:
            return None

        task.title = data.title
        task.priority = data.priority
        task.status = data.status
        task.assignee = data.assignee

        TaskRepository.update(db)

        return task

    @staticmethod
    def delete_task(db, task_id):

        task = TaskRepository.get_by_id(db, task_id)

        if not task:
            return False

        TaskRepository.delete(db, task)

        return True