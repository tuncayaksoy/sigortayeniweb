#!/bin/bash

# Sabit parametreler
SOURCE_DIR="./dist/"                          # Kopyalanacak dosya
REMOTE_USER_HOST="taksoy@185.22.185.123"                                                      # Uzak sunucu kullanıcı adı ve host
REMOTE_PATH="/srv/docker-volumes/test.sigortayeni.com"                                                           # Uzak sunucudaki hedef klasör
CONTAINER_NAME="test.sigortayeni.com"                                                # Yeniden başlatılacak Docker konteyner adı

# Klasör içeriğini uzak sunucuya kopyala
echo "📤 $SOURCE_DIR içeriği $REMOTE_USER_HOST:$REMOTE_PATH dizinine kopyalanıyor..."
rsync -av --progress "$SOURCE_DIR" "$REMOTE_USER_HOST:$REMOTE_PATH"

# rsync başarılı olduysa Docker konteynerini yeniden başlat
if [ "$?" -eq 0 ]; then
    echo "✅ Klasör içeriği başarıyla kopyalandı. Docker konteyneri yeniden başlatılıyor..."
    ssh "$REMOTE_USER_HOST" "docker restart $CONTAINER_NAME"
    echo "✅ $CONTAINER_NAME konteyneri yeniden başlatıldı."
else
    echo "❌ Klasör içeriği kopyalama başarısız oldu. Konteyner yeniden başlatılmadı."
    exit 1
fi
