from flask import Flask
from redis import Redis
import random

app = Flask(__name__)

# Подключаемся к Redis (имя сервиса совпадает с docker-compose.yml)
redis = Redis(host='redis', port=6379, decode_responses=True)

# Инициализируем список цитат при первом запуске
def init_quotes():
    if not redis.exists("quotes"):
        quotes = [
            "Учиться — значит открывать новые горизонты",
            "Ошибки — это ступени к успеху",
            "Тот, кто хочет — ищет возможности",
            "Большие цели требуют больших усилий",
            "Каждый день — шанс стать лучше"
        ]
        for quote in quotes:
            redis.rpush("quotes", quote)

@app.route('/')
def random_quote():
    init_quotes()
    length = redis.llen("quotes")
    index = random.randint(0, length - 1)
    quote = redis.lindex("quotes", index)
    return f"<h1>Цитата дня:</h1><p>{quote}</p>"

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
