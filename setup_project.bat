@echo off

echo Creating LifePilot AI Backend Structure...

mkdir backend
cd backend

mkdir app
mkdir app\api
mkdir app\api\v1
mkdir app\api\v1\endpoints
mkdir app\core
mkdir app\models
mkdir app\schemas
mkdir app\services
mkdir app\repositories
mkdir app\ai
mkdir app\middleware
mkdir app\utils
mkdir app\dependencies
mkdir app\exceptions
mkdir app\static
mkdir app\templates

mkdir uploads
mkdir uploads\documents
mkdir uploads\images
mkdir uploads\temp

mkdir tests
mkdir tests\unit
mkdir tests\integration
mkdir tests\api

mkdir migrations
mkdir scripts

type nul > app\main.py
type nul > app\__init__.py
type nul > app\api\v1\router.py
type nul > app\core\config.py
type nul > app\core\database.py
type nul > app\core\security.py
type nul > app\core\logging.py

type nul > requirements.txt
type nul > .env
type nul > .env.example
type nul > .gitignore
type nul > Dockerfile
type nul > docker-compose.yml
type nul > README.md

echo.
echo =====================================
echo Project Structure Created Successfully!
echo =====================================

pause