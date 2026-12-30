"""Monta o lançamento inicial em pasta nova, sem alterar arquivos de desenvolvimento."""
from argparse import ArgumentParser
from datetime import date
from pathlib import Path
import shutil
import xml.etree.ElementTree as ET

RAIZ = Path(__file__).resolve().parent.parent
BASE = 'https://buniorcomj.github.io/calculadora-entregadores/'
PAGINAS = (
    'index.html', 'calculadora/index.html', 'ferramentas/index.html',
    'noticias/index.html', 'noticias/apresentacao.html',
    'noticias/tutorial-calculadora-financeira.html', 'sobre/index.html',
    'privacidade/index.html', 'criterios-editoriais/index.html',
)
ADIADAS = ('aplicativo-x-clt/', 'noticias/tutorial-aplicativo-x-clt.html')
PUBLIC_JS = ('site.js', 'calculadora.js', 'ferramentas.mjs', 'ferramentas-ui.mjs',
             'comentarios.mjs', 'comentarios-config.mjs')
ARTIGOS = ('noticias/apresentacao.html', 'noticias/tutorial-calculadora-financeira.html')

def gerar(destino, base, publicado=None):
    destino = destino.resolve()
    if destino == RAIZ or destino.exists():
        raise ValueError('Escolha uma pasta de saída nova. Nada será sobrescrito.')
    if not base.startswith('https://') or not base.endswith('/'):
        raise ValueError('A URL definitiva deve começar com https:// e terminar com /.')
    destino.mkdir(parents=True)
    for rel in PAGINAS:
        texto = (RAIZ / rel).read_text(encoding='utf8').replace(BASE, base)
        if publicado and rel in ARTIGOS:
            texto = texto.replace('</head>', f'  <meta property="article:published_time" content="{publicado}">\n</head>', 1)
            # Acrescenta a data efetiva somente após aprovação.
            data_visivel = date.fromisoformat(publicado).strftime("%d/%m/%Y")
            texto = texto.replace('</h1>', f'</h1>\n          <p class="editorial-topic">Publicado em <time datetime="{publicado}">{data_visivel}</time></p>', 1)
        if publicado and rel == 'noticias/index.html':
            data_visivel = date.fromisoformat(publicado).strftime("%d/%m/%Y")
            texto = texto.replace('</h3>', f'</h3>\n          <p class="editorial-topic"><time datetime="{publicado}">{data_visivel}</time></p>')
        p = destino / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(texto, encoding='utf8')
    for diretorio in ('css', 'fontes', 'imagens'):
        shutil.copytree(RAIZ/'assets'/diretorio, destino/'assets'/diretorio)
    (destino/'assets/js').mkdir()
    for arquivo in PUBLIC_JS:
        shutil.copy2(RAIZ/'assets/js'/arquivo, destino/'assets/js'/arquivo)
    assert "origemComentarios = ''" in (destino/'assets/js/comentarios-config.mjs').read_text(), 'Comentários precisam permanecer desativados.'
    ET.register_namespace('', 'http://www.sitemaps.org/schemas/sitemap/0.9')
    sitemap = ET.parse(RAIZ/'sitemap.xml')
    for url in list(sitemap.getroot()):
        loc = url.find('{*}loc')
        if loc.text.removeprefix(BASE) in ADIADAS:
            sitemap.getroot().remove(url)
        else:
            loc.text = loc.text.replace(BASE, base)
    sitemap.write(destino/'sitemap.xml', encoding='utf-8', xml_declaration=True)
    (destino/'.nojekyll').touch()
    print(f'{len(PAGINAS)} páginas públicas em {destino}; comparador CLT preservado no desenvolvimento.')

if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--saida', required=True, type=Path)
    parser.add_argument('--base', default=BASE)
    parser.add_argument('--publicado', type=lambda s: date.fromisoformat(s).isoformat(), help='Data EFETIVA de lançamento, somente após aprovação.')
    args = parser.parse_args()
    gerar(args.saida, args.base, args.publicado)
