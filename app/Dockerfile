FROM python:3.11-slim-bookworm

RUN apt-get update
RUN apt-get install -y pipenv

ARG USERNAME=dev
ARG USER_UID=1000
ARG USER_GID=$USER_UID
RUN groupadd --gid $USER_GID $USERNAME \
	&& useradd --uid $USER_UID --gid $USER_GID -m $USERNAME \
	&& apt-get install -y sudo \
	&& echo $USERNAME ALL=\(ALL\) NOPASSWD:ALL > /etc/sudoers.d/$USERNAME \
	&& chmod 0440 /etc/sudoers.d/$USERNAME
USER $USERNAME

WORKDIR /home/dev/app

COPY Pipfile Pipfile.lock ./
RUN pipenv install --system

CMD ["uvicorn", "main:app", "--reload"]
