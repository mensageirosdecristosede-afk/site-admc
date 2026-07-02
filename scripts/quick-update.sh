#!/bin/bash
# ============================================
# Script para atualizar fotos dos carrosseis
# ============================================
#
# Uso:
#   bash scripts/quick-update.sh                    # Atualiza TODOS os departamentos
#   bash scripts/quick-update.sh kids               # Atualiza só Kids
#   bash scripts/quick-update.sh samteen            # Atualiza só SamTeen
#   bash scripts/quick-update.sh ritmos missoes     # Atualiza Ritmos e Missões
#
# Após atualizar, faça deploy:
#   bash scripts/deploy.sh
# ============================================

set -e

BASE_DIR="$(cd "$(dirname "$0")/.." && pwd)"
CONFIG_FILE="$BASE_DIR/website/assets/js/carousel-config.js"

# ============================================
# CONFIGURAÇÃO DOS DEPARTAMENTOS
# ============================================
declare -A FOLDERS=(
    ["kids"]="1O3P3MPFAGJS-jzTeRtrnY0SHRqIvi4LZ"
    ["samteen"]="1qlGb6XI7oLjIgle7LTnrsFM3mCt11K8r"
    ["congresso"]="1YsHmuGUS23nm5lgrOufH0vk7MRZ_s3Lz"
    ["uniaoMasculina"]="1w7mMUbgjwfBufwimZVUmhaQGw89PnaxM"
    ["uniaoFeminina"]="1Leqdymvk25szbMhaKuKXjGvvQmfbz-UG"
    ["orquestra"]="1MuvoI5TQpQO8ArkHTocVOOxcgR44ueS8"
    ["restaurados"]="1trknoCj8piC2fqdShzFkFiIrc5XhUApH"
    ["congregacoes"]="1XvDt1Rvthh9jkm8WPYRaEocgBHHOkqDv"
    ["aniversario"]="1m0_kN-h2PUS7EbRWU3OyGaWPzo6ABeMu"
    ["ritmos"]="1-5cHe9F5F4x-3MD_fQwGjfCfFfFMmq64"
    ["missoes"]="16MjexJ9U5DRzRLLivuL6T_Bqb8-k87Pp"
)

declare -A NAMES=(
    ["kids"]="ADMC Kids"
    ["samteen"]="Mocidade SamTeen"
    ["congresso"]="Congresso ADMC"
    ["uniaoMasculina"]="União Masculina"
    ["uniaoFeminina"]="União Feminina"
    ["orquestra"]="Orquestra Lira de Davi"
    ["restaurados"]="Restaurados Pela Graça"
    ["congregacoes"]="Congregações ADMC"
    ["aniversario"]="Aniversário ADMC"
    ["ritmos"]="Grupo Ritmos"
    ["missoes"]="Missões"
)

# ============================================
# FUNÇÕES
# ============================================

# Coleta fotos de uma pasta do Drive
get_photos() {
    local folder_id=$1
    local max_photos=${2:-10}
    
    curl -s "https://drive.google.com/drive/folders/$folder_id" | \
        grep -oP 'data-id="[^"]+' | \
        sed 's/data-id="//g' | \
        sort -u | \
        grep -v "^_gd$" | \
        grep -v "$folder_id" | \
        head -$max_photos
}

# Atualiza um departamento no carousel-config.js
update_department() {
    local key=$1
    local folder_id=${FOLDERS[$key]}
    local name=${NAMES[$key]}
    
    if [ -z "$folder_id" ]; then
        echo "❌ Departamento '$key' não encontrado!"
        echo "   Disponíveis: ${!FOLDERS[@]}"
        return 1
    fi
    
    echo "🔄 Atualizando: $name"
    
    # Coleta fotos
    local photos=$(get_photos "$folder_id" 10)
    local photos_array=($photos)
    local count=${#photos_array[@]}
    
    if [ $count -eq 0 ]; then
        echo "   ⚠️  Nenhuma foto encontrada!"
        return 0
    fi
    
    echo "   ✓ $count fotos encontradas"
    
    # Gera array de IDs para o JS
    local photos_js=""
    for id in "${photos_array[@]}"; do
        if [ -n "$photos_js" ]; then
            photos_js+=",\n"
        fi
        photos_js+="            '$id'"
    done
    
    # Cria padrão para buscar no arquivo (início do bloco do departamento)
    local search_start="$key: {"
    
    # Verifica se o departamento existe no arquivo
    if grep -q "$search_start" "$CONFIG_FILE"; then
        # Atualiza as fotos no bloco existente
        # Usa sed para substituir o array photos
        local temp_file=$(mktemp)
        
        awk -v key="$key" -v photos="$photos_js" '
        BEGIN { in_block = 0; in_photos = 0 }
        {
            if ($0 ~ key ": \\{") {
                in_block = 1
            }
            if (in_block && $0 ~ /photos: \[/) {
                in_photos = 1
                print "        photos: ["
                printf "%s\n", photos
                next
            }
            if (in_photos && $0 ~ /\]/) {
                in_photos = 0
                in_block = 0
                print "        ]"
                next
            }
            if (!in_photos) {
                print
            }
        }
        ' "$CONFIG_FILE" > "$temp_file"
        
        mv "$temp_file" "$CONFIG_FILE"
        echo "   ✓ Atualizado no arquivo"
    else
        echo "   ⚠️  Departamento não encontrado no carousel-config.js"
        echo "   Adicione manualmente ou recrie o arquivo"
    fi
    
    echo ""
}

# Lista departamentos disponíveis
list_departments() {
    echo "📋 Departamentos disponíveis:"
    echo ""
    for key in "${!FOLDERS[@]}"; do
        echo "  • $key - ${NAMES[$key]}"
    done
    echo ""
}

# ============================================
# MAIN
# ============================================

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║   ATUALIZAÇÃO DE CARROSSEIS - ADMC       ║"
echo "╚══════════════════════════════════════════╝"
echo ""

# Se nenhum argumento, atualiza todos
if [ $# -eq 0 ]; then
    echo "🔄 Atualizando TODOS os departamentos..."
    echo ""
    
    for key in "${!FOLDERS[@]}"; do
        update_department "$key"
    done
    
# Se passou "list", mostra departamentos
elif [ "$1" == "list" ] || [ "$1" == "-l" ]; then
    list_departments
    
# Se passou departamentos específicos
else
    for dept in "$@"; do
        update_department "$dept"
    done
fi

# Atualiza timestamp
NOW=$(date -u +"%Y-%m-%dT%H:%M:%S.000Z")
sed -i "s/Última atualização: .*/Última atualização: $NOW/" "$CONFIG_FILE"

echo "════════════════════════════════════════════"
echo "✅ Concluído!"
echo ""
echo "Para publicar as alterações:"
echo "  bash scripts/deploy.sh"
echo ""
