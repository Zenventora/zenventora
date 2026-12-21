FROM python:3.11-slim
WORKDIR /app
COPY myself/requirements.txt ./requirements.txt
RUN pip install --no-cache-dir -r requirements.txt
COPY myself/api ./api
ENV PYTHONPATH=/app/api
EXPOSE 10000
CMD ["uvicorn","app.main:app","--host","0.0.0.0","--port","10000"]
