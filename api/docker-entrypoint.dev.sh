#!/bin/bash
uvicorn src.main:app --host 0.0.0.0 --loop asyncio --reload >/app/uvicorn.log 2>&1
