"""Gera src/Imagens.html com as imagens do storytelling embutidas (WebP em base64).

Rodar da raiz do repo: python scripts/gerar_imagens.py
"""
import base64
import io
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / 'assets' / 'images' / 'story'
DESTINO = RAIZ / 'src' / 'Imagens.html'

# nome no JS: (arquivo, largura máxima)
IMAGENS = {
    'planilhas': ('planilhas.png', 900),
    'excel': ('excel.png', 200),
    'database': ('database.png', 240),
    'dashboard': ('dashboard-preview.png', 960),
}


def webp_base64(caminho, largura):
    im = Image.open(caminho)
    if im.width > largura:
        im = im.resize((largura, round(im.height * largura / im.width)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=82, method=6)
    return base64.b64encode(buf.getvalue()).decode()


linhas = []
for nome, (arquivo, largura) in IMAGENS.items():
    dados = webp_base64(ORIGEM / arquivo, largura)
    linhas.append(f"  {nome}: 'data:image/webp;base64,{dados}',")
    print(f'{nome}: {len(dados) // 1024} KB')

DESTINO.write_text(
    '<script>\n// Gerado por scripts/gerar_imagens.py. Não editar à mão.\nconst IMAGENS = {\n'
    + '\n'.join(linhas) + '\n};\n</script>\n',
    encoding='utf-8',
    newline='\n',
)
