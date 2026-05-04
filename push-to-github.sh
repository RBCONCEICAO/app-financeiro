#!/bin/bash

# Script para fazer push para GitHub
# Use: ./push-to-github.sh

cd ~/Documents/PROJETOS/Projects_IT

echo "🚀 Fazendo push para GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo "✅ Push realizado com sucesso!"
    echo "📱 Acesse seu repositório em: https://github.com/RBCONCEICAO/app-financeiro"
else
    echo "❌ Erro ao fazer push. Verifique sua autenticação."
fi
