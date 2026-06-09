FROM python:3.11-slim-bookworm AS base
EXPOSE 8000
RUN apt-get update && apt-get install -y pipenv vim
WORKDIR /app
COPY . .
RUN pipenv install --system
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--loop", "asyncio","--reload"]


FROM base AS prod
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--loop", "uvloop"]
