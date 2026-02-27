FROM python:3.8-slim
COPY . /app
WORKDIR /app
RUN pip install --no-cache-dir -r requirements.txt
CMD ["python", "app.py"]
# Disable debug mode by default
ENV DEBUG=False
EXPOSE 5000