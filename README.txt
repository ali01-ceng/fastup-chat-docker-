Bu proje, backend ve frontend servislerini Docker container’ları içinde çalıştırarak, mikrofondan konuşmayı metne dönüştüren (Speech-to-Text) ve karşılıklı chatleşmeyi sağlayan bir uygulamadır.


Docker ile Backend ve Frontend’i Çalıştırma

Projede frontend ve backend servisleri Docker container’ları içinde çalışır. Komut istemcisinden proje kök dizinine gidip aşağıdaki komutları çalıştırabilirsiniz:

docker-compose build
docker-compose up

Bu komutlar, backend’i 4000 portunda, frontend’i ise 3000 portunda çalıştıracaktır.

Backend API’ye tarayıcı üzerinden erişmek için:
http://localhost:4000/docs
Buradan FastAPI endpoint’lerini ve mesajları test edebilirsiniz.

Frontend’e tarayıcı üzerinden erişmek için:
http://localhost:3000
Chat uygulaması burada açılacaktır.

loğları takip etmek için docker-compose logs-f komutunu çalıştırabilirsiniz.

Model bazen anlamsız veya tutarsız cevaplar verebiliyor. Bu, modelin yetenekleriyle ilgili bir durum. Daha güçlü bir model kullanmak için daha iyi sistem ve donanım gerekiyor.

Kullanılan model İngilizce anlamaya yöneliktir, bu yüzden mesajlaşma ve konuşmaların doğru çalışması için İngilizce kullanılması önerilir.